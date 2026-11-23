export const normalizePath = (path) =>
  path.split(/[?#]/)[0].replace(/\/$/, '') || '/';
export const isReaderPath = (path) => /^\/features\/[^/]+\/?$/.test(path);
export const isFeatureIndexPath = (path) => normalizePath(path) === '/features';

export function isReturnPoint(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    typeof value.path === 'string' &&
    (value.path === '/' || /^\/features\/?$/.test(value.path)) &&
    Number.isFinite(value.y) &&
    value.y >= 0 &&
    value.y <= 10000000
  );
}
export function featureOrigin(data, path) {
  if (isFeatureIndexPath(path)) {
    return isReturnPoint(data?.homePoint) ? data.homePoint : null;
  }
  const point = data?.origins?.[normalizePath(path)];
  return isReaderPath(path) && isReturnPoint(point) ? point : null;
}
export function resumePoint(data, path, hash) {
  const point = data?.resume;
  return !hash &&
    isReturnPoint(point) &&
    normalizePath(point.path) === normalizePath(path)
    ? point
    : null;
}
