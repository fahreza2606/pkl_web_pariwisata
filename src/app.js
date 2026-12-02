import { DESTINATIONS } from './data/destinations.js';
import { CULINARY } from './data/culinary.js';
import { AGENCIES, PACKAGES } from './data/agencies.js';
import { MANUAL_ORIGINS } from './data/schema.js';

import { requestBrowserLocation } from './core/geo.js';
import {
  applyThemeToDom,
  getState,
  subscribe,
  toggleTheme,
  toggleWishlist,
  removeWishlistItem,
  clearWishlist,
  trackInteraction,
  setActiveLocation,
  clearActiveLocation,
  addSubmission,
} from './core/storage.js';
import { parseHash, navigate, onRouteChange } from './core/router.js';

import { renderNavbar, syncNavbarMorphDom } from './ui/navbar.js';
import { renderFooter } from './ui/footer.js';
import { renderDestinationDetailModal } from './ui/detailModal.js';
import { renderTripDrawer } from './ui/tripDrawer.js';
import { renderLocationModal } from './ui/locationModal.js';
import { showToast } from './ui/toast.js';

import { renderHomePage } from './pages/home.js';
import { renderDestinationsPage } from './pages/destinations.js';
import { renderCulinaryPage } from './pages/culinary.js';
import { renderAgenciesPage, buildPackageWhatsappUrl } from './pages/agencies.js';
import { renderAboutPage, runAnimatedCounters } from './pages/about.js';

const datasets = {
  destinations: DESTINATIONS,
  culinary: CULINARY,
  agencies: AGENCIES,
  packages: PACKAGES,
};

const uiState = {
  route: parseHash(),
  mobileMenuOpen: false,
  navbarCollapsed: false,
  navbarHoverExpanded: false,
  tripDrawerOpen: false,
  locationModalOpen: false,
  locationError: '',
  locationDetecting: false,
  detailModal: {
    open: false,
    destinationId: null,
    activeImageIndex: 0,
    activeCrossTab: 'culinary',
  },
  homeState: {
    activeMood: 'adem-pegunungan',
    heroSearch: '',
    heroRegion: 'all',
    heroCategory: 'all',
  },
  destFilters: {
    search: '',
    region: 'all',
    corridor: 'all',
    category: 'all',
    priceRange: 'all',
    mood: 'all',
    maxDistanceKm: 'all',
    sortBy: 'popular',
  },
  culinaryFilters: {
    search: '',
    type: 'all',
    region: 'all',
    maxDistanceKm: 'all',
    sortBy: 'popular',
  },
  agencyFilter: 'all',
  packageSearch: '',
  openAccordions: {},
  bookingDrafts: {},
  aboutErrors: {},
  isLoadingSkeleton: false,
};

let skeletonTimer = null;
const root = document.getElementById('app');

function syncFiltersFromRoute(route) {
  const { path, params } = route;
  if (path === '/destinasi') {
    uiState.destFilters.region = params.region || 'all';
    uiState.destFilters.corridor = params.corridor || 'all';
    uiState.destFilters.category = params.category || 'all';
    uiState.destFilters.mood = params.mood || 'all';
    uiState.destFilters.search = params.search || '';
    if (params.sortBy) uiState.destFilters.sortBy = params.sortBy;
  } else if (path === '/kuliner') {
    if (params.search !== undefined) uiState.culinaryFilters.search = params.search;
    if (params.region !== undefined) uiState.culinaryFilters.region = params.region;
    if (params.type !== undefined) uiState.culinaryFilters.type = params.type;
  }
}

function triggerSkeletonBriefly(callback) {
  uiState.isLoadingSkeleton = true;
  render();
  if (skeletonTimer) clearTimeout(skeletonTimer);
  skeletonTimer = setTimeout(() => {
    uiState.isLoadingSkeleton = false;
    callback?.();
    render();
  }, 190);
}

function isNavbarEffectivelyCollapsed() {
  return uiState.navbarCollapsed && !uiState.navbarHoverExpanded;
}

function bindNavbarHoverListeners() {
  const shell = root.querySelector('#navbar-shell');
  if (!shell) return;

  shell.addEventListener('mouseenter', () => {
    if (!uiState.navbarCollapsed || uiState.navbarHoverExpanded) return;
    uiState.navbarHoverExpanded = true;
    syncNavbarMorphDom(root, false);
  });

  shell.addEventListener('mouseleave', () => {
    if (!uiState.navbarHoverExpanded) return;
    uiState.navbarHoverExpanded = false;
    if (uiState.navbarCollapsed && uiState.mobileMenuOpen) {
      uiState.mobileMenuOpen = false;
      const mobileMenuEl = root.querySelector('#navbar-mobile-menu');
      if (mobileMenuEl) mobileMenuEl.classList.add('hidden');
    }
    syncNavbarMorphDom(root, isNavbarEffectivelyCollapsed());
  });
}

function render(focusSnapshot = null) {
  const state = getState();
  const { path } = uiState.route;

  let pageHtml = '';
  if (path === '/') {
    pageHtml = renderHomePage({
      datasets,
      state,
      homeState: uiState.homeState,
    });
  } else if (path === '/destinasi') {
    pageHtml = renderDestinationsPage({
      datasets,
      state,
      filters: uiState.destFilters,
      isLoadingSkeleton: uiState.isLoadingSkeleton,
    });
  } else if (path === '/kuliner') {
    pageHtml = renderCulinaryPage({
      datasets,
      state,
      filters: uiState.culinaryFilters,
      isLoadingSkeleton: uiState.isLoadingSkeleton,
    });
  } else if (path === '/biro') {
    pageHtml = renderAgenciesPage({
      datasets,
      agencyFilter: uiState.agencyFilter,
      packageSearch: uiState.packageSearch,
      openAccordions: uiState.openAccordions,
      bookingDrafts: uiState.bookingDrafts,
    });
  } else if (path === '/tentang') {
    pageHtml = renderAboutPage({
      datasets,
      state,
      formErrors: uiState.aboutErrors,
    });
  }

  const activeDest = uiState.detailModal.open
    ? datasets.destinations.find((d) => d.id === uiState.detailModal.destinationId)
    : null;

  root.innerHTML = `
    ${renderNavbar({
      currentPath: path,
      state,
      mobileMenuOpen: uiState.mobileMenuOpen,
      navbarCollapsed: isNavbarEffectivelyCollapsed(),
    })}
    <main class="flex-1">
      ${pageHtml}
    </main>
    ${renderFooter()}
    ${renderDestinationDetailModal({
      destination: activeDest,
      activeImageIndex: uiState.detailModal.activeImageIndex,
      activeCrossTab: uiState.detailModal.activeCrossTab,
      datasets,
    })}
    ${renderTripDrawer({
      open: uiState.tripDrawerOpen,
      wishlist: state.wishlist,
      datasets,
    })}
    ${renderLocationModal({
      open: uiState.locationModalOpen,
      location: state.location,
      errorMessage: uiState.locationError,
      detecting: uiState.locationDetecting,
    })}
  `;

  bindNavbarHoverListeners();

  if (path === '/tentang') {
    runAnimatedCounters(root);
  }

  // Restore input focus & cursor position when typing in search boxes
  if (focusSnapshot?.selector) {
    const el = root.querySelector(focusSnapshot.selector);
    if (el) {
      el.focus();
      if (typeof focusSnapshot.start === 'number' && typeof el.setSelectionRange === 'function') {
        try {
          el.setSelectionRange(focusSnapshot.start, focusSnapshot.end ?? focusSnapshot.start);
        } catch {
          // ignore input types not supporting selection range
        }
      }
    }
  }
}

async function handleFindNearby({ redirectToDirectory = false } = {}) {
  uiState.locationError = '';
  uiState.locationDetecting = true;
  if (uiState.locationModalOpen) render();

  showToast('Mendeteksi koordinat GPS Anda...', 'info', 2200);

  try {
    const coords = await requestBrowserLocation();
    uiState.locationDetecting = false;
    uiState.locationModalOpen = false;
    setActiveLocation({
      mode: 'gps',
      lat: coords.lat,
      lng: coords.lng,
      label: 'Posisi GPS Saya',
    });
    uiState.destFilters.sortBy = 'nearest';
    uiState.culinaryFilters.sortBy = 'nearest';
    showToast('Lokasi GPS aktif! Jarak destinasi dihitung otomatis.', 'success');

    if (redirectToDirectory && uiState.route.path === '/') {
      navigate('/destinasi', { sortBy: 'nearest' });
    } else {
      render();
    }
  } catch (err) {
    uiState.locationDetecting = false;
    uiState.locationError = err.message || 'Gagal mengambil lokasi GPS.';
    uiState.locationModalOpen = true;
    showToast('GPS tidak aktif. Pilih lokasi manual agar jarak tetap terhitung.', 'warning', 4200);
    render();
  }
}

function applyManualOriginById(originId) {
  const origin = MANUAL_ORIGINS.find((o) => o.id === originId);
  if (!origin) {
    showToast('Pilih salah satu titik awal terlebih dahulu.', 'warning');
    return;
  }
  uiState.locationError = '';
  uiState.locationModalOpen = false;
  setActiveLocation({
    mode: 'manual',
    lat: origin.lat,
    lng: origin.lng,
    label: origin.label,
  });
  uiState.destFilters.sortBy = 'nearest';
  uiState.culinaryFilters.sortBy = 'nearest';
  showToast(`Titik awal diatur ke ${origin.label}`, 'success');
  render();
}

function openDestinationModal(id) {
  const dest = datasets.destinations.find((d) => d.id === id);
  if (!dest) return;
  trackInteraction(dest, 1);
  uiState.detailModal = {
    open: true,
    destinationId: id,
    activeImageIndex: 0,
    activeCrossTab: 'culinary',
  };
  document.body.classList.add('overflow-hidden');
  render();
}

function closeDestinationModal() {
  uiState.detailModal.open = false;
  document.body.classList.remove('overflow-hidden');
  render();
}

function findItemMetaForHistory(id, kind) {
  if (kind === 'destination') return datasets.destinations.find((d) => d.id === id);
  if (kind === 'culinary') return datasets.culinary.find((c) => c.id === id);
  return null;
}

// Event Delegation: Clicks
root.addEventListener('click', (e) => {
  // Backdrop clicks for modals/drawers
  const backdrop = e.target.closest('[data-modal-backdrop]');
  if (backdrop && e.target === backdrop) {
    const type = backdrop.dataset.modalBackdrop;
    if (type === 'detail') closeDestinationModal();
    if (type === 'drawer') {
      uiState.tripDrawerOpen = false;
      render();
    }
    if (type === 'location') {
      uiState.locationModalOpen = false;
      render();
    }
    return;
  }

  const actionEl = e.target.closest('[data-action]');
  if (actionEl) {
    const action = actionEl.dataset.action;

    if (action === 'navbar-brand') {
      if (isNavbarEffectivelyCollapsed()) {
        e.preventDefault();
        uiState.navbarCollapsed = false;
        uiState.navbarHoverExpanded = false;
        syncNavbarMorphDom(root, false);
      }
      return;
    }

    if (action === 'toggle-theme') {
      const next = toggleTheme();
      showToast(`Mode ${next === 'dark' ? 'Gelap' : 'Terang'} diaktifkan.`, 'info', 2000);
      return;
    }

    if (action === 'toggle-mobile-menu') {
      uiState.mobileMenuOpen = !uiState.mobileMenuOpen;
      render();
      return;
    }

    if (action === 'close-mobile-menu') {
      uiState.mobileMenuOpen = false;
      render();
      return;
    }

    if (action === 'open-trip-drawer') {
      uiState.tripDrawerOpen = true;
      render();
      return;
    }

    if (action === 'close-trip-drawer') {
      uiState.tripDrawerOpen = false;
      render();
      return;
    }

    if (action === 'open-location-modal') {
      uiState.locationError = '';
      uiState.locationModalOpen = true;
      render();
      return;
    }

    if (action === 'close-location-modal') {
      uiState.locationModalOpen = false;
      render();
      return;
    }

    if (action === 'find-nearby') {
      handleFindNearby({ redirectToDirectory: uiState.route.path === '/' });
      return;
    }

    if (action === 'detect-gps') {
      handleFindNearby({ redirectToDirectory: false });
      return;
    }

    if (action === 'apply-manual-origin') {
      const sel = root.querySelector('#manual-origin-select');
      if (sel) applyManualOriginById(sel.value);
      return;
    }

    if (action === 'clear-location') {
      clearActiveLocation();
      if (uiState.destFilters.sortBy === 'nearest') uiState.destFilters.sortBy = 'popular';
      if (uiState.culinaryFilters.sortBy === 'nearest') uiState.culinaryFilters.sortBy = 'popular';
      uiState.destFilters.maxDistanceKm = 'all';
      showToast('Filter jarak lokasi dinonaktifkan.', 'info');
      render();
      return;
    }

    if (action === 'select-mood') {
      uiState.homeState.activeMood = actionEl.dataset.mood;
      render();
      return;
    }

    if (action === 'open-destination') {
      openDestinationModal(actionEl.dataset.id);
      return;
    }

    if (action === 'close-detail-modal') {
      closeDestinationModal();
      return;
    }

    if (action === 'select-gallery-image') {
      uiState.detailModal.activeImageIndex = Number(actionEl.dataset.index || 0);
      render();
      return;
    }

    if (action === 'switch-cross-tab') {
      uiState.detailModal.activeCrossTab = actionEl.dataset.tab;
      render();
      return;
    }

    if (action === 'toggle-wishlist') {
      const id = actionEl.dataset.id;
      const kind = actionEl.dataset.kind;
      const added = toggleWishlist(id, kind, findItemMetaForHistory(id, kind));
      showToast(
        added ? 'Disimpan ke Rencana Liburanku!' : 'Dihapus dari Rencana Liburanku.',
        added ? 'success' : 'info',
        2200
      );
      return;
    }

    if (action === 'remove-wishlist') {
      removeWishlistItem(actionEl.dataset.id, actionEl.dataset.kind);
      showToast('Item dihapus dari Rencana Liburanku.', 'info', 2000);
      return;
    }

    if (action === 'clear-wishlist') {
      clearWishlist();
      showToast('Semua rencana perjalanan telah dihapus.', 'info');
      return;
    }

    if (action === 'reset-filters') {
      triggerSkeletonBriefly(() => {
        uiState.destFilters = {
          search: '',
          region: 'all',
          corridor: 'all',
          category: 'all',
          priceRange: 'all',
          mood: 'all',
          maxDistanceKm: 'all',
          sortBy: getState().location?.active ? 'nearest' : 'popular',
        };
      });
      return;
    }

    if (action === 'reset-culinary-filters') {
      triggerSkeletonBriefly(() => {
        uiState.culinaryFilters = {
          search: '',
          type: 'all',
          region: 'all',
          maxDistanceKm: 'all',
          sortBy: getState().location?.active ? 'nearest' : 'popular',
        };
      });
      return;
    }

    if (action === 'filter-agency') {
      uiState.agencyFilter = actionEl.dataset.agency || 'all';
      render();
      return;
    }

    if (action === 'reset-agency-filters') {
      uiState.agencyFilter = 'all';
      uiState.packageSearch = '';
      render();
      return;
    }

    if (action === 'toggle-accordion') {
      const key = actionEl.dataset.key;
      uiState.openAccordions[key] = !uiState.openAccordions[key];
      render();
      return;
    }
  }

  // Destination filter buttons (HTM / mood)
  const destBtn = e.target.closest('[data-filter-btn]');
  if (destBtn) {
    const field = destBtn.dataset.filterBtn;
    const value = destBtn.dataset.value;
    triggerSkeletonBriefly(() => {
      uiState.destFilters[field] = value;
    });
    return;
  }

  // Culinary type buttons
  const kulBtn = e.target.closest('[data-culinary-btn]');
  if (kulBtn) {
    const field = kulBtn.dataset.culinaryBtn;
    const value = kulBtn.dataset.value;
    triggerSkeletonBriefly(() => {
      uiState.culinaryFilters[field] = value;
    });
  }
});

// Event Delegation: Inputs (Real-time search & booking inputs)
root.addEventListener('input', (e) => {
  const target = e.target;

  if (target.id === 'hero-smart-search') {
    uiState.homeState.heroSearch = target.value;
    render({
      selector: '#hero-smart-search',
      start: target.selectionStart,
      end: target.selectionEnd,
    });
    return;
  }

  if (target.matches('[data-filter="search"]')) {
    uiState.destFilters.search = target.value;
    render({
      selector: '[data-filter="search"]',
      start: target.selectionStart,
      end: target.selectionEnd,
    });
    return;
  }

  if (target.matches('[data-culinary-filter="search"]')) {
    uiState.culinaryFilters.search = target.value;
    render({
      selector: '[data-culinary-filter="search"]',
      start: target.selectionStart,
      end: target.selectionEnd,
    });
    return;
  }

  if (target.matches('[data-agency-search="true"]')) {
    uiState.packageSearch = target.value;
    render({
      selector: '[data-agency-search="true"]',
      start: target.selectionStart,
      end: target.selectionEnd,
    });
    return;
  }

  // WhatsApp booking draft updates (update href directly without losing input focus)
  if (target.matches('[data-booking-input]')) {
    const pkgId = target.dataset.pkgId;
    const field = target.dataset.bookingInput;
    const pkg = datasets.packages.find((p) => p.id === pkgId);
    if (!pkg) return;

    const current = uiState.bookingDrafts[pkgId] || {
      date: '',
      pax: pkg.minPax || 2,
    };
    current[field] = target.value;
    uiState.bookingDrafts[pkgId] = current;

    const agency = datasets.agencies.find((a) => a.id === pkg.agencyId);
    const waAnchor = root.querySelector(`[data-wa-link="${pkgId}"]`);
    if (waAnchor) {
      waAnchor.href = buildPackageWhatsappUrl(agency, pkg, current.date, current.pax);
    }
  }
});

// Event Delegation: Select dropdown changes
root.addEventListener('change', (e) => {
  const target = e.target;

  if (target.id === 'hero-region-select') {
    uiState.homeState.heroRegion = target.value;
    return;
  }

  if (target.id === 'hero-category-select') {
    uiState.homeState.heroCategory = target.value;
    return;
  }

  if (target.matches('[data-action="quick-manual-origin"]')) {
    if (target.value) applyManualOriginById(target.value);
    return;
  }

  if (target.matches('[data-filter]') && target.dataset.filter !== 'search') {
    const field = target.dataset.filter;
    const val = target.value;
    triggerSkeletonBriefly(() => {
      uiState.destFilters[field] = val;
    });
    return;
  }

  if (target.matches('[data-culinary-filter]') && target.dataset.culinaryFilter !== 'search') {
    const field = target.dataset.culinaryFilter;
    const val = target.value;
    triggerSkeletonBriefly(() => {
      uiState.culinaryFilters[field] = val;
    });
  }
});

// Event Delegation: Form submissions
root.addEventListener('submit', (e) => {
  const form = e.target;

  if (form.matches('[data-action="hero-search-submit"]')) {
    e.preventDefault();
    const q = uiState.homeState.heroSearch.trim();
    const region = uiState.homeState.heroRegion;
    const category = uiState.homeState.heroCategory;
    navigate('/destinasi', {
      ...(q ? { search: q } : {}),
      ...(region && region !== 'all' ? { region } : {}),
      ...(category && category !== 'all' ? { category } : {}),
    });
    return;
  }

  if (form.id === 'contribution-form') {
    e.preventDefault();
    const fd = new FormData(form);
    const kind = String(fd.get('kind') || '').trim();
    const region = String(fd.get('region') || '').trim();
    const name = String(fd.get('name') || '').trim();
    const category = String(fd.get('category') || '').trim();
    const author = String(fd.get('author') || '').trim();
    const price = String(fd.get('price') || '').trim() || 'Belum ditentukan';
    const description = String(fd.get('description') || '').trim();

    const errors = {};
    if (!region) errors.region = 'Pilih kabupaten/kota terlebih dahulu.';
    if (name.length < 3) errors.name = 'Nama tempat/kuliner minimal 3 karakter.';
    if (author.length < 2) errors.author = 'Masukkan nama pengusul yang valid.';
    if (description.length < 15)
      errors.description = 'Deskripsi minimal 15 karakter agar mudah diverifikasi.';

    uiState.aboutErrors = errors;
    if (Object.keys(errors).length > 0) {
      showToast('Mohon lengkapi kolom formulir yang masih kurang.', 'error');
      render();
      return;
    }

    addSubmission({ kind, region, name, category, author, price, description });
    uiState.aboutErrors = {};
    showToast(`Terima kasih ${author}! Usulan "${name}" berhasil dikirim.`, 'success', 4000);
    render();
  }
});

// Keyboard Escape closes modals/drawers
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (uiState.detailModal.open) {
      closeDestinationModal();
    } else if (uiState.tripDrawerOpen) {
      uiState.tripDrawerOpen = false;
      render();
    } else if (uiState.locationModalOpen) {
      uiState.locationModalOpen = false;
      render();
    }
  }
});

// Smart Morphing Navbar: deteksi arah scroll (scrollY <= 50 atau Scroll Up => penuh, scrollY > 80 & Scroll Down => Compact Pill)
let lastScrollY = window.scrollY || 0;
let scrollRafPending = false;

window.addEventListener(
  'scroll',
  () => {
    if (scrollRafPending) return;
    scrollRafPending = true;
    requestAnimationFrame(() => {
      scrollRafPending = false;
      if (document.body.classList.contains('overflow-hidden')) return;

      const currentY = Math.max(window.scrollY || window.pageYOffset || 0, 0);
      const prevEffective = isNavbarEffectivelyCollapsed();
      let nextCollapsed = uiState.navbarCollapsed;

      if (currentY <= 50) {
        nextCollapsed = false;
      } else if (currentY > 80 && currentY > lastScrollY + 4) {
        nextCollapsed = true;
      } else if (currentY < lastScrollY - 6) {
        nextCollapsed = false;
      }

      lastScrollY = currentY;
      uiState.navbarCollapsed = nextCollapsed;
      if (!nextCollapsed) {
        uiState.navbarHoverExpanded = false;
      } else if (uiState.navbarHoverExpanded) {
        const shell = root.querySelector('#navbar-shell');
        if (shell && typeof shell.matches === 'function' && !shell.matches(':hover')) {
          uiState.navbarHoverExpanded = false;
        }
      }

      const nextEffective = isNavbarEffectivelyCollapsed();
      if (nextEffective !== prevEffective) {
        if (nextEffective && uiState.mobileMenuOpen) {
          uiState.mobileMenuOpen = false;
          const mobileMenuEl = root.querySelector('#navbar-mobile-menu');
          if (mobileMenuEl) mobileMenuEl.classList.add('hidden');
        }
        syncNavbarMorphDom(root, nextEffective);
      }
    });
  },
  { passive: true }
);

// Init
applyThemeToDom();
syncFiltersFromRoute(uiState.route);
subscribe(() => render());
onRouteChange((nextRoute) => {
  uiState.route = nextRoute;
  uiState.mobileMenuOpen = false;
  uiState.navbarCollapsed = false;
  uiState.navbarHoverExpanded = false;
  lastScrollY = 0;
  syncFiltersFromRoute(nextRoute);
  render();
});

render();
