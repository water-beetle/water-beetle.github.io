export const shotIds = {
  clearing: ['arrival'],
  home: ['entry', 'pickaxe', 'outside'],
  meteor: ['wide', 'mining', 'iron', 'copper'],
  bench: ['built', 'workbench', 'frame'],
  lander: ['exterior', 'hatch'],
  cockpit: ['seat'],
};
export const sceneIds = Object.keys(shotIds);

export function validScene(value) {
  return (
    !!value &&
    sceneIds.includes(value.scene) &&
    shotIds[value.scene].includes(value.shot)
  );
}
export function sceneHref(value) {
  return '/#scene=' + value.scene + '&shot=' + value.shot;
}

const start = { scene: 'clearing', shot: 'arrival' };
const legacyHash = new Map([
  ['journey', start],
  ['top', start],
  ['features', start],
  ['updates', start],
  ['progress', { scene: 'lander', shot: 'exterior' }],
  ['step-home', { scene: 'home', shot: 'entry' }],
  ['step-meteor', { scene: 'meteor', shot: 'wide' }],
  ['step-mining', { scene: 'meteor', shot: 'mining' }],
  ['step-bench', { scene: 'bench', shot: 'built' }],
  ['step-research', { scene: 'home', shot: 'entry' }],
  ['step-drone', { scene: 'bench', shot: 'workbench' }],
]);
const legacyScene = new Map([
  ['computer', { scene: 'home', shot: 'entry' }],
  ['drone', { scene: 'bench', shot: 'workbench' }],
  ['meteor:close', { scene: 'meteor', shot: 'wide' }],
  ['meteor:inventory', { scene: 'meteor', shot: 'mining' }],
  ['bench:menu', { scene: 'bench', shot: 'workbench' }],
  ['bench:preview', { scene: 'bench', shot: 'built' }],
  ['bench:building', { scene: 'bench', shot: 'frame' }],
  ['bench:complete', { scene: 'bench', shot: 'frame' }],
]);
export function sceneFromHash(hash) {
  const raw = hash.replace(/^#/, '');
  const previous = legacyHash.get(raw);
  if (previous) return previous;
  const params = new URLSearchParams(raw);
  const scene = params.get('scene');
  const shot = params.get('shot');
  const fallback =
    legacyScene.get(scene + ':' + shot) ?? legacyScene.get(scene);
  if (fallback) return fallback;
  const selection = { scene, shot: shot || shotIds[scene]?.[0] };
  return validScene(selection) ? selection : null;
}

// Match the browser's object-fit: cover positioning.
export function coverPoint(point, image, viewport) {
  const scale = Math.max(
    viewport.width / image.width,
    viewport.height / image.height,
  );
  return {
    x:
      (point.x / 100) * image.width * scale +
      (viewport.width - image.width * scale) / 2,
    y:
      (point.y / 100) * image.height * scale +
      (viewport.height - image.height * scale) / 2,
  };
}
