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
          <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Gastronomi Jawa Tengah</span>
          <h1 class="font-heading font-extrabold text-3xl sm:text-4xl text-zinc-900 dark:text-zinc-100 mt-1">
            Direktori Kuliner &amp; Oleh-Oleh Khas
          </h1>
          <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 mt-2 max-w-2xl">
            Jelajahi cita rasa autentik dari Mendoan Banyumas, Lumpia Semarang, Garang Asem Kudus, Nasi Liwet Solo, hingga Carica Dieng beserta daftar warung legendarisnya.
          </p>
        </div>

        <button
          type="button"
          data-action="find-nearby"
          class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition cursor-pointer self-start"
        >
          ${icon('locate', 'w-4 h-4')}
          <span>${locActive ? `Terdekat dari ${escapeHtml(state.location.label)}` : 'Cari Kuliner Terdekat'}</span>
        </button>
      </div>

      <!-- Clear Glass Filter Panel + Ambient Emerald & Teal/Amber Orbs -->
      <div class="relative">
        <div class="pointer-events-none -z-10 -top-6 -left-6 absolute w-64 h-36 rounded-full bg-emerald-400/20 dark:bg-emerald-500/20 blur-3xl"></div>
        <div class="pointer-events-none -z-10 -bottom-6 -right-6 absolute w-64 h-36 rounded-full bg-amber-300/15 dark:bg-teal-300/15 blur-3xl"></div>

        <div class="p-5 rounded-3xl bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_8px_32px_rgba(24,24,27,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] space-y-4 transition-colors duration-300">
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              data-culinary-btn="type"
              data-value="all"
              class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                filters.type === 'all'
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_4px_14px_rgba(5,150,105,0.28)]'
                  : 'bg-white/50 dark:bg-zinc-800/50 border-stone-200/70 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-white/80 dark:hover:bg-zinc-700/70'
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
                class="px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  filters.type === type
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_4px_14px_rgba(5,150,105,0.28)]'
                    : 'bg-white/50 dark:bg-zinc-800/50 border-stone-200/70 dark:border-white/10 text-zinc-700 dark:text-zinc-300 hover:bg-white/80 dark:hover:bg-zinc-700/70'
                }"
              >
                ${escapeHtml(type)}
              </button>
            `
            ).join('')}
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-stone-200/60 dark:border-white/10">
            <div class="relative">
              <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400">
                ${icon('search', 'w-4 h-4')}
              </span>
              <input
                type="search"
                data-culinary-filter="search"
                value="${escapeHtml(filters.search)}"
                placeholder="Cari nama kuliner atau warung..."
                class="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
              />
            </div>

            <select
              data-culinary-filter="region"
              aria-label="Filter asal daerah kuliner"
              class="px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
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
              class="px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
            >
              <option value="popular" ${filters.sortBy === 'popular' ? 'selected' : ''}>Urutkan: Terpopuler</option>
              <option value="nearest" ${filters.sortBy === 'nearest' ? 'selected' : ''} ${
      !locActive ? 'disabled' : ''
    }>Urutkan: Terdekat ${!locActive ? '(Aktifkan Lokasi)' : ''}</option>
              <option value="price_asc" ${filters.sortBy === 'price_asc' ? 'selected' : ''}>Urutkan: Harga Terjangkau</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Results -->
      ${
        isLoadingSkeleton
          ? renderSkeletonGrid(6)
          : results.length === 0
          ? renderEmptyState({
              title: 'Kuliner tidak ditemukan',
              description: 'Coba pilih jenis kuliner lain atau reset filter daerah asal.',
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
