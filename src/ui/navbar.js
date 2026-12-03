import { icon } from './icons.js';
import { escapeHtml } from './helpers.js';

const NAV_ITEMS = [
  { path: '/', label: 'Beranda' },
  { path: '/destinasi', label: 'Destinasi' },
  { path: '/kuliner', label: 'Kuliner' },
  { path: '/biro', label: 'Biro & Paket' },
  { path: '/tentang', label: 'Tentang & Kontribusi' },
];

export function renderNavbar({ currentPath, state, mobileMenuOpen }) {
  const wishlistCount = state.wishlist.length;
  const isDark = state.theme === 'dark';
  const locActive = state.location?.active;

  return `
    <header id="main-navbar" class="sticky top-3 z-40 px-3 sm:px-6 lg:px-8 pointer-events-none">
      <div
        id="navbar-shell"
        class="max-w-7xl mx-auto rounded-2xl bg-white/85 dark:bg-zinc-950/85 backdrop-blur-xl backdrop-saturate-150 border border-stone-200/85 dark:border-zinc-800/85 shadow-[0_8px_28px_rgba(24,24,27,0.08)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)] pointer-events-auto transition-colors duration-300"
      >
        <div class="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <!-- Brand -->
          <a
            href="#/"
            class="flex items-center gap-2.5 group shrink-0 min-h-[44px]"
            aria-label="Jateng Explore, kembali ke Beranda"
          >
            <span class="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              ${icon('compass', 'w-5 h-5')}
            </span>
            <div class="leading-tight">
              <span class="font-heading font-extrabold text-base sm:text-lg tracking-tight text-zinc-900 dark:text-zinc-100 block whitespace-nowrap">
                Jateng<span class="text-emerald-700 dark:text-emerald-400">Explore</span>
              </span>
              <span class="text-[11px] font-semibold tracking-wide text-zinc-600 dark:text-zinc-400 hidden sm:block whitespace-nowrap">
                Visit Jawa Tengah
              </span>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <nav class="hidden lg:flex items-center gap-1" aria-label="Navigasi utama">
            ${NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return `
                <a
                  href="#${item.path}"
                  ${active ? 'aria-current="page"' : ''}
                  class="relative inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-xl text-sm whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'text-emerald-800 dark:text-emerald-300 font-semibold bg-emerald-50 dark:bg-emerald-950/60'
                      : 'text-zinc-700 dark:text-zinc-300 font-medium hover:text-zinc-950 dark:hover:text-white hover:bg-stone-100/80 dark:hover:bg-zinc-900/70'
                  }"
                >
                  <span>${escapeHtml(item.label)}</span>
                </a>
              `;
            }).join('')}
          </nav>

          <!-- Action Controls -->
          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-action="open-location-modal"
              class="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors duration-200 active:scale-95 whitespace-nowrap ${
                locActive
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border-stone-200 dark:border-zinc-700 hover:border-emerald-600 dark:hover:border-emerald-400'
              }"
              aria-label="Atur lokasi GPS atau titik awal manual"
            >
              ${icon('locate', 'w-4 h-4 text-emerald-700 dark:text-emerald-400')}
              <span class="hidden md:inline max-w-[130px] truncate">
                ${locActive ? escapeHtml(state.location.label || 'Lokasi Aktif') : 'Lokasi Saya'}
              </span>
            </button>

            <button
              type="button"
              data-action="open-trip-drawer"
              class="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors duration-200 active:scale-95 whitespace-nowrap"
              aria-label="Buka Rencana Liburanku (${wishlistCount} item)"
            >
              ${icon('bookmark', 'w-4 h-4')}
              <span class="hidden sm:inline">Rencana</span>
              <span
                class="inline-flex items-center justify-center min-w-[22px] h-5 px-1.5 rounded-full text-[11px] font-bold ${
                  wishlistCount > 0 ? 'bg-amber-400 text-zinc-950' : 'bg-emerald-900 text-white'
                }"
              >
                ${wishlistCount}
              </span>
            </button>

            <button
              type="button"
              data-action="toggle-theme"
              class="w-11 h-11 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-amber-300 hover:border-emerald-600 dark:hover:border-emerald-400 flex items-center justify-center transition-colors duration-200 active:scale-95 shrink-0"
              aria-label="${isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}"
            >
              <span class="animate-themeIcon inline-flex items-center justify-center">
                ${icon(isDark ? 'sun' : 'moon', 'w-4 h-4')}
              </span>
            </button>

            <button
              type="button"
              data-action="toggle-mobile-menu"
              class="lg:hidden inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-xl border border-stone-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 text-xs font-semibold active:scale-95 transition-colors duration-200 shrink-0"
              aria-label="Menu navigasi"
              aria-expanded="${mobileMenuOpen}"
            >
              ${icon(mobileMenuOpen ? 'x' : 'menu', 'w-4 h-4')}
              <span class="hidden sm:inline">Menu</span>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        ${
          mobileMenuOpen
            ? `
          <div id="navbar-mobile-menu" class="lg:hidden border-t border-stone-200/80 dark:border-zinc-800 px-4 py-3.5 space-y-1.5 animate-fadeIn">
            ${NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return `
                <a
                  href="#${item.path}"
                  data-action="close-mobile-menu"
                  ${active ? 'aria-current="page"' : ''}
                  class="flex items-center min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-emerald-700 text-white font-semibold'
                      : 'text-zinc-700 dark:text-zinc-200 hover:bg-stone-100 dark:hover:bg-zinc-900'
                  }"
                >
                  ${escapeHtml(item.label)}
                </a>
              `;
            }).join('')}
            <div class="pt-2.5 mt-2 border-t border-stone-200/80 dark:border-zinc-800 flex items-center justify-between px-2">
              <span class="text-xs font-medium text-zinc-600 dark:text-zinc-400">Tampilan Tema</span>
              <button
                type="button"
                data-action="toggle-theme"
                class="inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-xs font-semibold text-zinc-800 dark:text-zinc-100"
              >
                ${icon(isDark ? 'sun' : 'moon', 'w-3.5 h-3.5 text-emerald-700 dark:text-amber-300')}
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
