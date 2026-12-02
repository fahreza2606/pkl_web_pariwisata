import { icon } from './icons.js';
import { escapeHtml } from './helpers.js';

const NAV_ITEMS = [
  { path: '/', label: 'Beranda' },
  { path: '/destinasi', label: 'Destinasi' },
  { path: '/kuliner', label: 'Kuliner' },
  { path: '/biro', label: 'Biro & Paket' },
  { path: '/tentang', label: 'Tentang & Kontribusi' },
];

function getMorphClassMap(collapsed) {
  return {
    header: collapsed
      ? 'sticky top-0 z-40 w-full px-4 pointer-events-none transition-all duration-500 ease-in-out'
      : 'sticky top-0 z-40 w-full pointer-events-auto transition-all duration-500 ease-in-out',
    shell: collapsed
      ? 'w-fit mx-auto mt-3 px-6 py-2.5 rounded-full bg-white/75 dark:bg-zinc-900/75 backdrop-blur-xl backdrop-saturate-150 border border-white/60 dark:border-white/15 shadow-lg hover:shadow-xl hover:border-emerald-400/50 pointer-events-auto transition-all duration-500 ease-in-out'
      : 'w-full mx-auto bg-white/75 dark:bg-zinc-950/75 backdrop-blur-xl backdrop-saturate-150 border-b border-stone-200/70 dark:border-zinc-800/70 pointer-events-auto transition-all duration-500 ease-in-out',
    inner: collapsed
      ? 'flex items-center justify-center gap-0 transition-all duration-500 ease-in-out'
      : 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 transition-all duration-500 ease-in-out',
    brandSub: collapsed
      ? 'max-h-0 opacity-0 overflow-hidden text-[10px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400 transition-all duration-300'
      : 'max-h-5 opacity-100 text-[10px] font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400 hidden sm:block transition-all duration-300',
    navLinks: collapsed
      ? 'hidden lg:flex items-center gap-0 opacity-0 scale-95 max-w-0 overflow-hidden pointer-events-none transition-all duration-500 ease-in-out origin-center'
      : 'hidden lg:flex items-center gap-1 opacity-100 scale-100 max-w-4xl transition-all duration-500 ease-in-out origin-center',
    actions: collapsed
      ? 'flex items-center gap-0 opacity-0 scale-95 max-w-0 overflow-hidden pointer-events-none transition-all duration-500 ease-in-out origin-right'
      : 'flex items-center gap-2 opacity-100 scale-100 max-w-md transition-all duration-500 ease-in-out origin-right',
  };
}

/**
 * Memperbarui class morphing Navbar secara langsung tanpa me-render ulang halaman
 * agar animasi CSS duration-500 berjalan mulus saat scroll.
 */
export function syncNavbarMorphDom(root, collapsed) {
  if (!root?.querySelector) return;
  const cls = getMorphClassMap(collapsed);
  const header = root.querySelector('#main-navbar');
  const shell = root.querySelector('#navbar-shell');
  const inner = root.querySelector('#navbar-inner');
  const brand = root.querySelector('#navbar-brand');
  const brandSub = root.querySelector('#navbar-brand-sub');
  const navLinks = root.querySelector('#navbar-nav-links');
  const actions = root.querySelector('#navbar-actions');

  if (header) header.className = cls.header;
  if (shell) shell.className = cls.shell;
  if (inner) inner.className = cls.inner;
  if (brandSub) brandSub.className = cls.brandSub;
  if (navLinks) navLinks.className = cls.navLinks;
  if (actions) actions.className = cls.actions;
  if (brand) {
    brand.setAttribute('data-collapsed', collapsed ? 'true' : 'false');
    brand.setAttribute(
      'title',
      collapsed ? 'Klik untuk membuka penuh menu navigasi' : 'Jateng Explore — Beranda'
    );
  }
}

export function renderNavbar({
  currentPath,
  state,
  mobileMenuOpen,
  navbarCollapsed = false,
}) {
  const wishlistCount = state.wishlist.length;
  const isDark = state.theme === 'dark';
  const locActive = state.location?.active;
  const cls = getMorphClassMap(navbarCollapsed);

  return `
    <header id="main-navbar" class="${cls.header}">
      <div id="navbar-shell" class="${cls.shell}">
        <div id="navbar-inner" class="${cls.inner}">
          <!-- Brand (Ikon & Nama Website) -->
          <a
            id="navbar-brand"
            href="#/"
            data-action="navbar-brand"
            data-collapsed="${navbarCollapsed ? 'true' : 'false'}"
            title="${navbarCollapsed ? 'Klik untuk membuka penuh menu navigasi' : 'Jateng Explore — Beranda'}"
            class="flex items-center gap-2.5 group shrink-0 cursor-pointer"
          >
            <span class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/25 group-hover:scale-105 transition-transform duration-300">
              ${icon('compass', 'w-5 h-5')}
            </span>
            <div class="leading-tight">
              <span class="font-heading font-extrabold text-base sm:text-lg tracking-tight text-zinc-900 dark:text-zinc-100 block transition-colors duration-300 whitespace-nowrap">
                Jateng<span class="text-emerald-600 dark:text-emerald-400">Explore</span>
              </span>
              <span id="navbar-brand-sub" class="${cls.brandSub} whitespace-nowrap">
                Visit Jawa Tengah
              </span>
            </div>
          </a>

          <!-- Desktop Navigation with animated underline -->
          <nav id="navbar-nav-links" class="${cls.navLinks}" aria-label="Navigasi utama">
            ${NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return `
                <a
                  href="#${item.path}"
                  class="group relative px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                    active
                      ? 'text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50/80 dark:bg-emerald-500/10'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-white/60 dark:hover:bg-zinc-800/50'
                  }"
                >
                  <span>${escapeHtml(item.label)}</span>
                  <span
                    class="pointer-events-none absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full bg-emerald-600 dark:bg-emerald-400 origin-center transition-transform duration-300 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-75 opacity-60'
                    }"
                  ></span>
                </a>
              `;
            }).join('')}
          </nav>

          <!-- Action Controls -->
          <div id="navbar-actions" class="${cls.actions}">
            <!-- Quick GPS Button (Clear Glass) -->
            <button
              type="button"
              data-action="open-location-modal"
              class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border backdrop-blur-md transition-all duration-300 cursor-pointer active:scale-95 whitespace-nowrap ${
                locActive
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-white/60 dark:bg-zinc-900/55 text-zinc-700 dark:text-zinc-200 border-white/70 dark:border-white/15 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-sm'
              }"
              title="Atur lokasi GPS atau titik awal manual"
            >
              ${icon('locate', 'w-4 h-4 text-emerald-600 dark:text-emerald-400')}
              <span class="hidden md:inline max-w-[130px] truncate">
                ${locActive ? escapeHtml(state.location.label || 'Lokasi Aktif') : 'Lokasi Saya'}
              </span>
            </button>

            <!-- Wishlist / Trip Planner Drawer Trigger -->
            <button
              type="button"
              data-action="open-trip-drawer"
              class="relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/25 transition-all duration-300 cursor-pointer active:scale-95 whitespace-nowrap"
              aria-label="Buka Rencana Liburanku"
            >
              ${icon('bookmark', 'w-4 h-4')}
              <span class="hidden sm:inline">Rencana</span>
              <span
                class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-bold transition-transform ${
                  wishlistCount > 0 ? 'bg-amber-400 text-zinc-950' : 'bg-emerald-500 text-white'
                }"
              >
                ${wishlistCount}
              </span>
            </button>

            <!-- Theme Toggle (Desktop & Mobile) -->
            <button
              type="button"
              data-action="toggle-theme"
              class="w-9 h-9 rounded-xl border border-white/70 dark:border-white/15 bg-white/60 dark:bg-zinc-900/55 backdrop-blur-md text-zinc-700 dark:text-amber-300 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-sm flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-90 shrink-0"
              aria-label="${isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}"
              title="${isDark ? 'Mode Cerah' : 'Mode Gelap'}"
            >
              <span class="animate-themeIcon inline-flex items-center justify-center">
                ${icon(isDark ? 'sun' : 'moon', 'w-4 h-4')}
              </span>
            </button>

            <!-- Mobile Hamburger -->
            <button
              type="button"
              data-action="toggle-mobile-menu"
              class="lg:hidden w-9 h-9 rounded-xl border border-white/70 dark:border-white/15 bg-white/60 dark:bg-zinc-900/55 backdrop-blur-md text-zinc-700 dark:text-zinc-200 flex items-center justify-center cursor-pointer active:scale-95 transition-all duration-300 shrink-0"
              aria-label="Menu navigasi"
              aria-expanded="${mobileMenuOpen}"
            >
              ${icon(mobileMenuOpen ? 'x' : 'menu', 'w-5 h-5')}
            </button>
          </div>
        </div>

        <!-- Mobile Menu (Clear Glass + Theme Toggle row) -->
        ${
          mobileMenuOpen && !navbarCollapsed
            ? `
          <div id="navbar-mobile-menu" class="lg:hidden border-t border-stone-200/70 dark:border-zinc-800/70 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl px-4 py-3.5 space-y-1.5 animate-fadeIn">
            ${NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return `
                <a
                  href="#${item.path}"
                  data-action="close-mobile-menu"
                  class="block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-emerald-600 text-white font-semibold shadow-sm shadow-emerald-600/20'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-white/60 dark:hover:bg-zinc-800/60'
                  }"
                >
                  ${escapeHtml(item.label)}
                </a>
              `;
            }).join('')}
            <div class="pt-2 mt-2 border-t border-stone-200/70 dark:border-zinc-800/70 flex items-center justify-between px-2">
              <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">Tampilan Tema</span>
              <button
                type="button"
                data-action="toggle-theme"
                class="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/60 dark:bg-zinc-800/60 border border-stone-200/70 dark:border-zinc-700/60 text-xs font-semibold text-zinc-800 dark:text-zinc-100 cursor-pointer"
              >
                ${icon(isDark ? 'sun' : 'moon', 'w-3.5 h-3.5 text-emerald-600 dark:text-amber-300')}
                <span>${isDark ? 'Mode Cerah' : 'Mode Gelap'}</span>
              </button>
            </div>
          </div>
        `
            : ''
        }
      </div>
    </header>
  `;
}
