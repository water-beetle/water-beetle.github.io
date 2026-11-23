import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isReturnPoint,
  featureOrigin,
  resumePoint,
} from '../lib/story-navigation.mjs';

test('a direct feature has no invented return origin', () => {
  assert.equal(featureOrigin({}, '/features/home/'), null);
  assert.equal(featureOrigin({}, '/features/'), null);
});

test('full-document navigation preserves the scene and feature list independently', () => {
  const home = {
    path: '/',
    y: 0,
    focusHref: '/features/factory/',
    scopeId: 'scene-viewer',
  };
  const index = {
    path: '/features/',
    y: 140,
    focusHref: '/features/spaceship/',
  };
  const data = {
    homePoint: home,
    origins: { '/features/factory': home, '/features/spaceship': index },
  };
  assert.deepEqual(featureOrigin(data, '/features/factory/'), home);
  assert.deepEqual(featureOrigin(data, '/features/spaceship/'), index);
  assert.deepEqual(featureOrigin(data, '/features/'), home);
  assert.equal(featureOrigin(data, '/updates/'), null);
});

test('scroll resumes only on its destination and explicit scenes take priority', () => {
  const point = { path: '/', y: 0 };
  const data = { resume: point };
  assert.deepEqual(resumePoint(data, '/', ''), point);
  assert.equal(resumePoint(data, '/features/', ''), null);
  assert.equal(resumePoint(data, '/', '#scene=home&shot=entry'), null);
});

test('retired, external and looping return destinations are rejected', () => {
  for (const path of [
    'https://example.com',
    '//example.com',
    '/updates/',
    '/features/home/',
    '../',
  ]) {
    assert.equal(isReturnPoint({ path, y: 4 }), false);
  }
  for (const y of [-1, Infinity, NaN, '200', 10000001]) {
    assert.equal(isReturnPoint({ path: '/', y }), false);
  }
  assert.equal(isReturnPoint({ path: '/features/', y: 0 }), true);
});
