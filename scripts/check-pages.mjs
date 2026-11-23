import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { sceneFromHash } from '../lib/world-navigation.mjs';

const root = resolve('dist/client');
const origin = 'https://water-beetle.github.io';
const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  const parsed = new URL(url);
  assert.equal(parsed.origin, origin);
  return parsed.pathname;
});
assert.equal(new Set(routes).size, routes.length);
assert.ok(routes.includes('/') && routes.includes('/features/'));

const details = readdirSync(join(root, 'features'), { withFileTypes: true })
  .filter(
    (entry) =>
      entry.isDirectory() &&
      existsSync(join(root, 'features', entry.name, 'index.html')),
  )
  .map((entry) => `/features/${entry.name}/`)
  .sort();
assert.deepEqual(
  routes.filter((route) => /^\/features\/[^/]+\/$/.test(route)).sort(),
  details,
);

for (const retired of ['updates', 'drafts', 'devlog', 'optimization']) {
  assert.ok(
    !existsSync(join(root, retired)) &&
      !existsSync(join(root, retired + '.html')),
    'Retired route: ' + retired,
  );
}
assert.ok(existsSync(join(root, '.nojekyll')));
assert.ok(existsSync(join(root, '404.html')));

const home = readFileSync(join(root, 'index.html'), 'utf8');
for (const marker of [
  'ORBITAL FALL',
  'data-world-scene="clearing"',
  '운철과 구리질 원석',
  '부품을 달고 사다리를 오른다',
  '직접 만든 착륙선으로 이륙한다',
  '<noscript>',
  '/media/play/frame.webp',
  '/media/play/cockpit.webp',
]) {
  assert.ok(home.includes(marker), 'Missing game introduction: ' + marker);
}

const retiredContent =
  /\/updates\/|개발 기록|구현한 내용|확인한 범위|남은 작업|WHAT WE VERIFIED|DEVELOPMENT RECORD/i;
for (const route of routes) {
  const html = readFileSync(join(root, route, 'index.html'), 'utf8');
  assert.doesNotMatch(html, retiredContent, route);
  assert.match(html, /lang="ko"/);
  assert.equal(
    [...html.matchAll(/<h1(?:\s|>)/g)].length,
    1,
    'One heading: ' + route,
  );
  assert.equal([...html.matchAll(/src="\/site-analytics\.js"/g)].length, 1);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, 'Unique anchors: ' + route);
  for (const [, raw] of html.matchAll(/(?:src|href)="((?:\/|#)[^"]*)"/g)) {
    const url = new URL(raw.replaceAll('&amp;', '&'), origin + route);
    let file = decodeURIComponent(url.pathname);
    if (file.endsWith('/')) file += 'index.html';
    assert.ok(
      existsSync(join(root, file)),
      'Missing link: ' + route + ' -> ' + file,
    );
    if (url.hash.startsWith('#scene=')) {
      assert.ok(sceneFromHash(url.hash), 'Invalid scene address: ' + url.hash);
    } else if (url.hash && url.pathname === route) {
      assert.ok(
        ids.includes(decodeURIComponent(url.hash.slice(1))),
        'Missing anchor: ' + url.hash,
      );
    }
  }
  if (details.includes(route)) {
    assert.match(html, /data-article-type="feature"/);
    assert.match(html, /data-gallery-item="true"/);
    assert.match(html, /comments-feature-/);
  }
}
console.log(
  `Verified ${routes.length} game pages, navigation, media, analytics and removal of the journal.`,
);
