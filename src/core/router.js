/**
 * Lightweight Hash Router (#/path?query=value)
 */

const VALID_ROUTES = new Set(['/', '/destinasi', '/kuliner', '/biro', '/tentang']);

export function parseHash() {
  const rawHash = window.location.hash || '#/';
  const withoutPrefix = rawHash.startsWith('#') ? rawHash.slice(1) : rawHash;
  const [rawPath, rawQuery = ''] = withoutPrefix.split('?');
  const path = VALID_ROUTES.has(rawPath) ? rawPath : '/';

  const params = {};
  if (rawQuery) {
    const sp = new URLSearchParams(rawQuery);
    sp.forEach((value, key) => {
      params[key] = value;
    });
  }

  return { path, params };
}

export function navigate(path, params = {}) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '' && value !== 'all') {
      sp.set(key, String(value));
    }
  });
  const qs = sp.toString();
  const nextHash = `#${path}${qs ? `?${qs}` : ''}`;
  if (window.location.hash === nextHash) {
    window.dispatchEvent(new CustomEvent('app:route-refresh'));
  } else {
    window.location.hash = nextHash;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

export function onRouteChange(handler) {
  const listener = () => handler(parseHash());
  window.addEventListener('hashchange', listener);
  window.addEventListener('app:route-refresh', listener);
  return () => {
    window.removeEventListener('hashchange', listener);
    window.removeEventListener('app:route-refresh', listener);
  };
}
