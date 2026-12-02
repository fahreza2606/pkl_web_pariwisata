import { icon } from './icons.js';
import { escapeHtml } from './helpers.js';
import { MANUAL_ORIGINS } from '../data/schema.js';

export function renderLocationModal({ open, location, errorMessage, detecting }) {
  if (!open) return '';

  return `
    <div
      id="location-modal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      data-modal-backdrop="location"
    >
      <div class="relative w-full max-w-lg rounded-3xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_20px_60px_rgba(24,24,27,0.2)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.55)] overflow-hidden animate-scaleIn transition-colors duration-300">
        <!-- Ambient Emerald & Teal/Amber Glow -->
        <div class="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-emerald-400/20 dark:bg-emerald-500/20 blur-3xl"></div>
        <div class="pointer-events-none absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-amber-300/15 dark:bg-teal-500/15 blur-3xl"></div>

        <div class="relative px-6 py-4 border-b border-stone-200/70 dark:border-white/10 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              ${icon('locate', 'w-5 h-5')}
            </span>
            <div>
              <h2 id="location-modal-title" class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">
                Atur Lokasi / Titik Awal
              </h2>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Hitung jarak Haversine akurat ke seluruh wisata</p>
            </div>
          </div>

          <button
            type="button"
            data-action="close-location-modal"
            class="w-9 h-9 rounded-xl bg-white/60 dark:bg-zinc-800/60 border border-stone-200/70 dark:border-white/10 hover:bg-stone-100/80 dark:hover:bg-zinc-700/80 text-zinc-600 dark:text-zinc-300 flex items-center justify-center cursor-pointer transition"
            aria-label="Tutup pengaturan lokasi"
          >
            ${icon('x', 'w-5 h-5')}
          </button>
        </div>

        <div class="relative p-6 space-y-5">
          ${
            location?.active
              ? `
            <div class="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/45 backdrop-blur-md border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-between gap-3">
              <div class="text-xs">
                <span class="font-bold text-emerald-700 dark:text-emerald-300 block">Titik Awal Aktif (${location.mode === 'gps' ? 'GPS Perangkat' : 'Lokasi Manual'})</span>
                <span class="text-emerald-600 dark:text-emerald-400">${escapeHtml(location.label)} (${location.lat.toFixed(4)}, ${location.lng.toFixed(4)})</span>
              </div>
              <button
                type="button"
                data-action="clear-location"
                class="px-3 py-1.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-emerald-200/80 dark:border-emerald-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:text-rose-600 cursor-pointer shrink-0 transition"
              >
                Nonaktifkan
              </button>
            </div>
          `
              : ''
          }

          ${
            errorMessage
              ? `
            <div class="p-4 rounded-2xl bg-amber-50/85 dark:bg-amber-950/45 backdrop-blur-md border border-amber-200/80 dark:border-amber-800/60 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
              ${icon('alert-triangle', 'w-4 h-4 text-amber-500 shrink-0 mt-0.5')}
              <div>
                <p class="font-semibold mb-0.5">GPS Tidak Dapat Diakses</p>
                <p class="leading-relaxed opacity-90">${escapeHtml(errorMessage)}</p>
              </div>
            </div>
          `
              : ''
          }

          <!-- GPS Button -->
          <button
            type="button"
            data-action="detect-gps"
            ${detecting ? 'disabled' : ''}
            class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-60 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition cursor-pointer"
          >
            ${icon('locate', `w-4 h-4 ${detecting ? 'animate-spin' : ''}`)}
            <span>${detecting ? 'Mendeteksi Koordinat GPS...' : 'Gunakan Lokasi GPS Saya Sekarang'}</span>
          </button>

          <div class="relative flex items-center py-1">
            <div class="flex-grow border-t border-stone-200/80 dark:border-white/10"></div>
            <span class="shrink mx-3 text-xs font-medium text-zinc-400">atau pilih titik awal manual</span>
            <div class="flex-grow border-t border-stone-200/80 dark:border-white/10"></div>
          </div>

          <!-- Manual Fallback Dropdown -->
          <div class="space-y-2">
            <label for="manual-origin-select" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Pilih Lokasi Manual / Titik Awal
            </label>
            <div class="flex gap-2">
              <select
                id="manual-origin-select"
                class="flex-1 px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 backdrop-blur-md border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
              >
                <option value="">-- Pilih Stasiun / Alun-Alun Kota --</option>
                ${MANUAL_ORIGINS.map(
                  (orig) => `
                  <option value="${escapeHtml(orig.id)}" ${
                    location?.label === orig.label ? 'selected' : ''
                  }>
                    ${escapeHtml(orig.label)}
                  </option>
                `
                ).join('')}
              </select>
              <button
                type="button"
                data-action="apply-manual-origin"
                class="px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-emerald-600 hover:bg-zinc-800 dark:hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm transition cursor-pointer shrink-0"
              >
                Terapkan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
