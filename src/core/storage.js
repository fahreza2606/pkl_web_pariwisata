/**
 * Manajemen State & Persistensi localStorage
 * Menyimpan Tema (Dark/Light), Wishlist (Rencana Liburanku),
 * Riwayat Interaksi untuk Smart Personalization, Lokasi Aktif, dan Usulan Kontributor.
 */

const KEYS = {
  THEME: 'jateng_explore_theme',
  WISHLIST: 'jateng_explore_wishlist',
  HISTORY: 'jateng_explore_history',
  LOCATION: 'jateng_explore_location',
  SUBMISSIONS: 'jateng_explore_submissions',
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

function detectInitialTheme() {
  try {
    const saved = localStorage.getItem(KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

const state = {
  theme: detectInitialTheme(),
  wishlist: readJson(KEYS.WISHLIST, []),
  history: readJson(KEYS.HISTORY, {
    categories: {},
    regions: {},
    recentIds: [],
  }),
  location: readJson(KEYS.LOCATION, {
    active: false,
    mode: null,
    lat: null,
    lng: null,
    label: '',
  }),
  submissions: readJson(KEYS.SUBMISSIONS, []),
};

const listeners = new Set();

function notify() {
  listeners.forEach((cb) => cb(getState()));
}

export function applyThemeToDom(theme = state.theme) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function getState() {
  return {
    theme: state.theme,
    wishlist: [...state.wishlist],
    history: {
      categories: { ...state.history.categories },
      regions: { ...state.history.regions },
      recentIds: [...state.history.recentIds],
    },
    location: { ...state.location },
    submissions: [...state.submissions],
  };
}

export function subscribe(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(KEYS.THEME, state.theme);
  } catch {
    // ignore
  }
  applyThemeToDom(state.theme);
  notify();
  return state.theme;
}

export function isWishlisted(id, kind) {
  return state.wishlist.some((entry) => entry.id === id && entry.kind === kind);
}

export function toggleWishlist(id, kind, metaForHistory = null) {
  const exists = isWishlisted(id, kind);
  if (exists) {
    state.wishlist = state.wishlist.filter(
      (entry) => !(entry.id === id && entry.kind === kind)
    );
  } else {
    state.wishlist = [
      ...state.wishlist,
      { id, kind, addedAt: new Date().toISOString() },
    ];
    if (metaForHistory) {
      trackInteraction(metaForHistory, 2);
    }
  }
  writeJson(KEYS.WISHLIST, state.wishlist);
  notify();
  return !exists;
}

export function removeWishlistItem(id, kind) {
  state.wishlist = state.wishlist.filter(
    (entry) => !(entry.id === id && entry.kind === kind)
  );
  writeJson(KEYS.WISHLIST, state.wishlist);
  notify();
}

export function clearWishlist() {
  state.wishlist = [];
  writeJson(KEYS.WISHLIST, state.wishlist);
  notify();
}

export function trackInteraction(item, weight = 1) {
  if (!item) return;
  const { id, category, type, region } = item;
  const catKey = category || type;

  if (catKey) {
    state.history.categories[catKey] = (state.history.categories[catKey] || 0) + weight;
  }
  if (region) {
    state.history.regions[region] = (state.history.regions[region] || 0) + weight;
  }
  if (id) {
    state.history.recentIds = [
      id,
      ...state.history.recentIds.filter((existing) => existing !== id),
    ].slice(0, 12);
  }

  writeJson(KEYS.HISTORY, state.history);
  notify();
}

export function setActiveLocation({ mode, lat, lng, label }) {
  state.location = {
    active: true,
    mode,
    lat,
    lng,
    label,
  };
  writeJson(KEYS.LOCATION, state.location);
  notify();
}

export function clearActiveLocation() {
  state.location = {
    active: false,
    mode: null,
    lat: null,
    lng: null,
    label: '',
  };
  writeJson(KEYS.LOCATION, state.location);
  notify();
}

export function addSubmission(entry) {
  const record = {
    ...entry,
    id: `sub-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  state.submissions = [record, ...state.submissions];
  writeJson(KEYS.SUBMISSIONS, state.submissions);
  notify();
  return record;
}
