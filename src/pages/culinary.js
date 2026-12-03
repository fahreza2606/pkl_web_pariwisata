import { icon } from '../ui/icons.js';
import {
  escapeHtml,
  renderSkeletonGrid,
  renderEmptyState,
} from '../ui/helpers.js';
import { renderCulinaryCard } from '../ui/card.js';
import { REGIONS, CULINARY_TYPES } from '../data/schema.js';
import { filterCulinary } from '../core/filters.js';

export function renderCulinaryPage({
  datasets,
  state,
  filters,
  isLoadingSkeleton,
}) {
  const results = filterCulinary(datasets.culinary, filters, state.location);
  const locActive = state.location?.active;

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <!-- Header -->
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">Gastronomi Jawa Tengah</span>
          <h1
            data-gsap-words="true"
            data-gsap-hero="true"
            class="font-heading font-extrabold text-3xl sm:text-4xl text-zinc-900 dark:text-zinc-100 mt-1"
          >
            Direktori Kuliner &amp; Oleh-Oleh Khas
          </h1>
          <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mt-2 max-w-2xl">
            Jelajahi cita rasa autentik dari Mendoan Banyumas, Lumpia Semarang, Garang Asem Kudus, Nasi Liwet Solo, hingga Carica Dieng beserta daftar warung legendarisnya.
          </p>
        </div>

        <button
          type="button"
          data-action="find-nearby"
          class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors self-start"
        >
          ${icon('locate', 'w-4 h-4')}
          <span>${locActive ? `Terdekat dari ${escapeHtml(state.location.label)}` : 'Cari Kuliner Terdekat'}</span>
        </button>
      </div>

      <!-- Filter Panel -->
      <div class="p-5 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 space-y-4">
        <div class="flex flex-wrap gap-2">
          <button
            type="button"
            data-culinary-btn="type"
            data-value="all"
            class="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
              filters.type === 'all'
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-stone-50 dark:bg-zinc-800 border-stone-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-600'
            }"
          >
            Semua Jenis
          </button>
          ${CULINARY_TYPES.map(
            (type) => `
            <button
              type="button"
              data-culinary-btn="type"
              data-value="${escapeHtml(type)}"
              class="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                filters.type === type
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-stone-50 dark:bg-zinc-800 border-stone-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-600'
              }"
            >
              ${escapeHtml(type)}
            </button>
          `
          ).join('')}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-stone-200 dark:border-zinc-800">
          <div class="relative">
            <label for="culinary-filter-search" class="sr-only">Cari nama kuliner atau warung</label>
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">
              ${icon('search', 'w-4 h-4')}
            </span>
            <input
              id="culinary-filter-search"
              type="search"
              data-culinary-filter="search"
              value="${escapeHtml(filters.search)}"
              placeholder="Cari nama kuliner atau warung..."
              class="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
            />
          </div>

          <select
            data-culinary-filter="region"
            aria-label="Filter asal daerah kuliner"
            class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="all" ${filters.region === 'all' ? 'selected' : ''}>Semua Asal Daerah</option>
            ${REGIONS.map(
              (r) =>
                `<option value="${escapeHtml(r.id)}" ${filters.region === r.id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`
            ).join('')}
          </select>

          <select
            data-culinary-filter="sortBy"
            aria-label="Urutkan kuliner"
            class="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
          >
            <option value="popular" ${filters.sortBy === 'popular' ? 'selected' : ''}>Urutkan: Terpopuler</option>
            <option value="nearest" ${filters.sortBy === 'nearest' ? 'selected' : ''} ${
    !locActive ? 'disabled' : ''
  }>Urutkan: Terdekat ${!locActive ? '(Aktifkan Lokasi)' : ''}</option>
            <option value="price_asc" ${filters.sortBy === 'price_asc' ? 'selected' : ''}>Urutkan: Harga Terjangkau</option>
          </select>
        </div>
      </div>

      ${
        isLoadingSkeleton
          ? renderSkeletonGrid(6)
          : results.length === 0
          ? renderEmptyState({
              title: 'Kuliner tidak ditemukan',
              description: 'Pilih jenis kuliner lain atau atur ulang filter daerah asal untuk melihat semua sajian.',
              actionAttr: 'data-action="reset-culinary-filters"',
            })
          : `
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${results.map((item) => renderCulinaryCard(item)).join('')}
        </div>
      `
      }
    </div>
  `;
}
