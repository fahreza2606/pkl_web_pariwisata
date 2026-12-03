import { icon } from '../ui/icons.js';
import {
  escapeHtml,
  renderSkeletonGrid,
  renderEmptyState,
} from '../ui/helpers.js';
import { renderDestinationCard } from '../ui/card.js';
import {
  CORRIDORS,
  REGIONS,
  DESTINATION_CATEGORIES,
  MOOD_CURATIONS,
  MANUAL_ORIGINS,
} from '../data/schema.js';
import { filterDestinations } from '../core/filters.js';

export function renderDestinationsPage({
  datasets,
  state,
  filters,
  isLoadingSkeleton,
}) {
  const results = filterDestinations(datasets.destinations, filters, state.location);
  const locActive = state.location?.active;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Direktori Pariwisata</span>
          <h1
            data-gsap-words="true"
            data-gsap-hero="true"
            class="font-heading font-extrabold text-3xl sm:text-4xl text-zinc-900 dark:text-zinc-100 mt-1"
          >
            Destinasi Wisata Jawa Tengah
          </h1>
          <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mt-2 max-w-2xl">
            Filter berdasarkan wilayah, kategori, harga tiket masuk, atau aktifkan GPS untuk mengurutkan destinasi terdekat menggunakan kalkulasi Haversine.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-action="find-nearby"
            class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
          >
            ${icon('locate', 'w-4 h-4')}
            <span>Cari di Sekitar Saya</span>
          </button>

          <button
            type="button"
            data-action="open-location-modal"
            class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 hover:border-emerald-600 text-zinc-800 dark:text-zinc-100 text-sm font-semibold transition-colors"
          >
            ${icon('map-pin', 'w-4 h-4 text-emerald-700 dark:text-emerald-400')}
            <span>${locActive ? escapeHtml(state.location.label) : 'Pilih Titik Awal Manual'}</span>
          </button>
        </div>
      </div>

      <!-- Location Status / Inline Manual Quick Bar -->
      ${
        locActive
          ? `
        <div class="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex items-center gap-3 text-sm">
            <span class="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
              ${icon('locate', 'w-4 h-4')}
            </span>
            <div>
              <p class="font-semibold text-emerald-950 dark:text-emerald-200">
                Kalkulasi Jarak Aktif: ${escapeHtml(state.location.label)}
              </p>
              <p class="text-xs text-emerald-800 dark:text-emerald-300">
                Menampilkan jarak Haversine akurat (${state.location.mode === 'gps' ? 'GPS Perangkat' : 'Titik Awal Manual'}).
              </p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <select
              data-filter="maxDistanceKm"
              aria-label="Filter radius jarak"
              class="min-h-[44px] px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
            >
              <option value="all" ${filters.maxDistanceKm === 'all' ? 'selected' : ''}>Semua Jarak</option>
              <option value="5" ${filters.maxDistanceKm === '5' ? 'selected' : ''}>Radius &lt; 5 km</option>
              <option value="15" ${filters.maxDistanceKm === '15' ? 'selected' : ''}>Radius &lt; 15 km</option>
              <option value="30" ${filters.maxDistanceKm === '30' ? 'selected' : ''}>Radius &lt; 30 km</option>
            </select>
            <button
              type="button"
              data-action="clear-location"
              class="min-h-[44px] px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-emerald-300 dark:border-emerald-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:text-rose-700 transition-colors"
            >
              Reset Lokasi
            </button>
          </div>
        </div>
      `
          : `
        <div class="p-4 rounded-2xl bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div class="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
            ${icon('info', 'w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0')}
            <span>Ingin melihat jarak tempuh ke setiap destinasi? Aktifkan GPS atau pilih titik awal manual di samping.</span>
          </div>
          <select
            data-action="quick-manual-origin"
            aria-label="Pilih lokasi manual cepat"
            class="min-h-[44px] px-3 py-2 rounded-xl bg-white dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100"
          >
            <option value="">Pilih Lokasi Manual / Titik Awal...</option>
            ${MANUAL_ORIGINS.map(
              (o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`
            ).join('')}
          </select>
        </div>
      `
      }

      <!-- Filter Bar Multi-Kriteria -->
      <div class="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 space-y-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div class="sm:col-span-2 lg:col-span-2 relative">
            <label for="dest-filter-search" class="sr-only">Cari nama wisata, kota, atau tag</label>
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">
              ${icon('search', 'w-4 h-4')}
            </span>
            <input
              id="dest-filter-search"
              type="search"
              data-filter="search"
              value="${escapeHtml(filters.search)}"
              placeholder="Cari nama wisata, kota, atau tag..."
              class="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
            />
          </div>

          <select
            data-filter="region"
            aria-label="Filter Kabupaten/Kota"
            class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="all" ${filters.region === 'all' ? 'selected' : ''}>Semua Kab/Kota</option>
            ${REGIONS.map(
              (r) =>
                `<option value="${escapeHtml(r.id)}" ${filters.region === r.id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`
            ).join('')}
          </select>

          <select
            data-filter="category"
            aria-label="Filter Kategori Wisata"
            class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="all" ${filters.category === 'all' ? 'selected' : ''}>Semua Kategori</option>
            ${DESTINATION_CATEGORIES.map(
              (cat) =>
                `<option value="${escapeHtml(cat)}" ${filters.category === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`
            ).join('')}
          </select>

          <select
            data-filter="sortBy"
            aria-label="Urutkan destinasi"
            class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="popular" ${filters.sortBy === 'popular' ? 'selected' : ''}>Urutkan: Terpopuler</option>
            <option value="nearest" ${filters.sortBy === 'nearest' ? 'selected' : ''} ${
    !locActive ? 'disabled' : ''
  }>Urutkan: Terdekat ${!locActive ? '(Aktifkan Lokasi)' : ''}</option>
            <option value="price_asc" ${filters.sortBy === 'price_asc' ? 'selected' : ''}>Urutkan: Harga Terendah</option>
          </select>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-stone-200 dark:border-zinc-800">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-semibold text-zinc-600 dark:text-zinc-400 mr-1">HTM:</span>
            ${[
              { val: 'all', label: 'Semua' },
              { val: 'free', label: 'Gratis' },
              { val: 'paid', label: 'Berbayar' },
            ]
              .map(
                (p) => `
              <button
                type="button"
                data-filter-btn="priceRange"
                data-value="${p.val}"
                class="min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                  filters.priceRange === p.val
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-stone-50 dark:bg-zinc-800 border-stone-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-600'
                }"
              >
                ${p.label}
              </button>
            `
              )
              .join('')}

            ${
              filters.corridor && filters.corridor !== 'all'
                ? `
              <span class="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                <span>Kawasan: ${escapeHtml(
                  CORRIDORS.find((c) => c.id === filters.corridor)?.name || filters.corridor
                )}</span>
                <button type="button" data-filter-btn="corridor" data-value="all" class="p-1 hover:text-rose-600" aria-label="Hapus filter kawasan">
                  ${icon('x', 'w-3.5 h-3.5')}
                </button>
              </span>
            `
                : ''
            }

            ${
              filters.mood && filters.mood !== 'all'
                ? `
              <span class="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300">
                <span>Mood: ${escapeHtml(
                  MOOD_CURATIONS.find((m) => m.tag === filters.mood)?.label || filters.mood
                )}</span>
                <button type="button" data-filter-btn="mood" data-value="all" class="p-1 hover:text-rose-600" aria-label="Hapus filter mood">
                  ${icon('x', 'w-3.5 h-3.5')}
                </button>
              </span>
            `
                : ''
            }
          </div>

          <div class="flex items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
            <span>Menampilkan <strong class="text-zinc-900 dark:text-zinc-100">${results.length}</strong> destinasi</span>
            <button
              type="button"
              data-action="reset-filters"
              class="min-h-[40px] px-2 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              Reset Filter
            </button>
          </div>
        </div>
      </div>

      ${
        isLoadingSkeleton
          ? renderSkeletonGrid(6)
          : results.length === 0
          ? renderEmptyState({
              title: 'Destinasi tidak ditemukan',
              description:
                'Tidak ada destinasi yang sesuai dengan kombinasi filter atau radius jarak saat ini. Atur ulang filter atau perluas radius pencarian.',
            })
          : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${results.map((d) => renderDestinationCard(d)).join('')}
        </div>
      `
      }
    </div>
  `;
}
