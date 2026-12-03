import { icon } from './icons.js';
import { escapeHtml } from './helpers.js';
import { MANUAL_ORIGINS } from '../data/schema.js';

export function renderLocationModal({ open, location, errorMessage, detecting }) {
  if (!open) return '';

  return `
    <div
      id="location-modal"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/60 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-modal-title"
      data-modal-backdrop="location"
    >
      <div class="relative w-full max-w-lg rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-2xl overflow-hidden animate-scaleIn transition-colors duration-300">
        <div class="px-6 py-4 border-b border-stone-200 dark:border-zinc-800 flex items-center justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
              ${icon('locate', 'w-5 h-5')}
            </span>
            <div>
              <h2 id="location-modal-title" class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">
                Atur Lokasi / Titik Awal
              </h2>
              <p class="text-xs text-zinc-600 dark:text-zinc-400">Hitung jarak Haversine akurat ke seluruh wisata</p>
            </div>
          </div>

          <button
            type="button"
            data-action="close-location-modal"
            class="w-11 h-11 rounded-xl bg-stone-100 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 hover:bg-stone-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 flex items-center justify-center transition-colors"
            aria-label="Tutup pengaturan lokasi"
          >
            ${icon('x', 'w-5 h-5')}
          </button>
        </div>

        <div class="p-6 space-y-5">
          ${
            location?.active
              ? `
            <div class="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-3">
              <div class="text-xs">
                <span class="font-bold text-emerald-800 dark:text-emerald-300 block">Titik Awal Aktif (${location.mode === 'gps' ? 'GPS Perangkat' : 'Lokasi Manual'})</span>
                <span class="text-emerald-700 dark:text-emerald-400">${escapeHtml(location.label)} (${location.lat.toFixed(4)}, ${location.lng.toFixed(4)})</span>
              </div>
              <button
                type="button"
                data-action="clear-location"
                class="min-h-[40px] px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-zinc-800 dark:text-zinc-100 hover:text-rose-600 shrink-0 transition-colors"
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
            <div class="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800 flex items-start gap-3 text-xs text-amber-950 dark:text-amber-200">
              ${icon('alert-triangle', 'w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5')}
              <div>
                <p class="font-semibold mb-0.5">GPS Tidak Dapat Diakses</p>
                <p class="leading-relaxed">${escapeHtml(errorMessage)}</p>
              </div>
            </div>
          `
              : ''
          }

          <button
            type="button"
            data-action="detect-gps"
            ${detecting ? 'disabled' : ''}
            class="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
          >
            ${icon('locate', `w-4 h-4 ${detecting ? 'animate-spin' : ''}`)}
            <span>${detecting ? 'Mendeteksi Koordinat GPS...' : 'Gunakan Lokasi GPS Saya Sekarang'}</span>
          </button>

          <div class="relative flex items-center py-1">
            <div class="flex-grow border-t border-stone-200 dark:border-zinc-800"></div>
            <span class="shrink mx-3 text-xs font-medium text-zinc-600 dark:text-zinc-400">atau pilih titik awal manual</span>
            <div class="flex-grow border-t border-stone-200 dark:border-zinc-800"></div>
          </div>

          <div class="space-y-2">
            <label for="manual-origin-select" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200">
              Pilih Lokasi Manual / Titik Awal
            </label>
            <div class="flex gap-2">
              <select
                id="manual-origin-select"
                class="flex-1 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                <option value="">Pilih Stasiun atau Alun-Alun Kota...</option>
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
                class="min-h-[44px] px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-emerald-700 hover:bg-zinc-800 dark:hover:bg-emerald-800 text-white text-sm font-semibold transition-colors shrink-0"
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
