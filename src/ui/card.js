import { icon } from './icons.js';
import { escapeHtml, formatRupiah, renderSmartImage } from './helpers.js';
import { formatDistanceKm } from '../core/geo.js';
import { isWishlisted } from '../core/storage.js';

function renderDistanceBadge(distanceKm) {
  if (typeof distanceKm !== 'number' || Number.isNaN(distanceKm)) return '';
  return `
    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 dark:bg-zinc-950/90 text-emerald-800 dark:text-emerald-300 border border-emerald-300/80 dark:border-emerald-700/70 shadow-sm">
      ${icon('map-pin', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0')}
      <span>${formatDistanceKm(distanceKm)} dari lokasi Anda</span>
    </span>
  `;
}

function renderWishlistButton(id, kind, saved, title) {
  return `
    <button
      type="button"
      data-action="toggle-wishlist"
      data-id="${escapeHtml(id)}"
      data-kind="${escapeHtml(kind)}"
      aria-label="${saved ? 'Hapus dari Rencana Liburanku' : 'Simpan ke Rencana Liburanku'}: ${escapeHtml(title)}"
      aria-pressed="${saved}"
      class="w-11 h-11 rounded-xl flex items-center justify-center border transition-colors duration-200 shadow-sm active:scale-95 ${
        saved
          ? 'bg-rose-600 border-rose-500 text-white hover:bg-rose-700 animate-heartPop'
          : 'bg-white/95 dark:bg-zinc-900/95 border-stone-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:text-rose-600 dark:hover:text-rose-400'
      }"
    >
      ${icon('heart', 'w-4 h-4', saved)}
    </button>
  `;
}

/**
 * Unified Card untuk Destinasi Pariwisata (16:9 + Motion entrance & hover + kontras AA)
 */
export function renderDestinationCard(dest) {
  const saved = isWishlisted(dest.id, 'destination');
  const distBadge = renderDistanceBadge(dest.distanceKm);

  return `
    <article
      data-motion-card="true"
      class="group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors duration-300 flex flex-col"
    >
      <div class="relative aspect-video overflow-hidden bg-stone-100 dark:bg-zinc-800">
        <button
          type="button"
          data-action="open-destination"
          data-id="${escapeHtml(dest.id)}"
          class="block w-full h-full text-left"
          aria-label="Lihat detail ${escapeHtml(dest.name)}"
        >
          ${renderSmartImage(
            dest.images?.[0],
            dest.name,
            dest.category,
            'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
          )}
          <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/35 via-transparent to-zinc-950/15 opacity-75 group-hover:opacity-90 transition-opacity duration-300"></div>
        </button>

        <div class="absolute inset-x-0 top-0 p-3 flex items-start justify-between gap-2 pointer-events-none">
          <div class="flex flex-wrap gap-1.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 border border-stone-200/80 dark:border-zinc-800 shadow-sm">
              ${icon('map-pin', 'w-3 h-3 text-emerald-700 dark:text-emerald-400')}
              <span>${escapeHtml(dest.region)}</span>
            </span>
            <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white/95 dark:bg-zinc-950/90 text-zinc-800 dark:text-zinc-200 border border-stone-200/80 dark:border-zinc-800 shadow-sm">
              ${escapeHtml(dest.category)}
            </span>
          </div>
          <div class="pointer-events-auto">
            ${renderWishlistButton(dest.id, 'destination', saved, dest.name)}
          </div>
        </div>

        ${
          distBadge
            ? `<div class="absolute left-3 bottom-3 pointer-events-none">${distBadge}</div>`
            : ''
        }
      </div>

      <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
              ${icon('star', 'w-3.5 h-3.5 text-amber-500', true)}
              <span>${dest.rating.toFixed(1)}</span>
              <span class="text-zinc-600 dark:text-zinc-400 font-normal">(${dest.reviewCount.toLocaleString('id-ID')})</span>
            </div>
            <span class="inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400">
              ${icon('clock', 'w-3.5 h-3.5')}
              <span class="truncate max-w-[140px]">${escapeHtml(dest.openHours.split('(')[0].trim())}</span>
            </span>
          </div>

          <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
            <button
              type="button"
              data-action="open-destination"
              data-id="${escapeHtml(dest.id)}"
              class="text-left hover:underline decoration-emerald-600/50 underline-offset-4"
            >
              ${escapeHtml(dest.name)}
            </button>
          </h3>

          <p class="mt-2 text-sm text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
            ${escapeHtml(dest.shortDesc)}
          </p>
        </div>

        <div class="pt-4 border-t border-stone-200/80 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div>
            <span class="block text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-semibold">Tiket Masuk</span>
            <span class="font-heading font-bold text-base ${
              dest.price === 0
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-zinc-900 dark:text-zinc-100'
            }">
              ${escapeHtml(dest.priceLabel || formatRupiah(dest.price))}
            </span>
          </div>

          <button
            type="button"
            data-action="open-destination"
            data-id="${escapeHtml(dest.id)}"
            class="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors duration-200"
          >
            <span>Lihat Rute &amp; Info</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Unified Card untuk Kuliner & Oleh-Oleh (16:9 + Motion + rekomendasi warung)
 */
export function renderCulinaryCard(item) {
  const saved = isWishlisted(item.id, 'culinary');
  const distBadge = renderDistanceBadge(item.distanceKm);

  return `
    <article
      data-motion-card="true"
      class="group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors duration-300 flex flex-col"
    >
      <div class="relative aspect-video overflow-hidden bg-stone-100 dark:bg-zinc-800">
        ${renderSmartImage(
          item.image,
          item.name,
          item.type,
          'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
        )}
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/35 via-transparent to-zinc-950/15"></div>

        <div class="absolute inset-x-0 top-0 p-3 flex items-start justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 dark:bg-zinc-950/90 text-zinc-900 dark:text-zinc-100 border border-stone-200/80 dark:border-zinc-800 shadow-sm">
              ${icon('map-pin', 'w-3 h-3 text-amber-600 dark:text-amber-400')}
              <span>${escapeHtml(item.region)}</span>
            </span>
            <span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 dark:bg-zinc-950/90 text-amber-800 dark:text-amber-300 border border-stone-200/80 dark:border-zinc-800 shadow-sm">
              ${escapeHtml(item.type)}
            </span>
          </div>
          ${renderWishlistButton(item.id, 'culinary', saved, item.name)}
        </div>

        ${
          distBadge
            ? `<div class="absolute left-3 bottom-3">${distBadge}</div>`
            : ''
        }
      </div>

      <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 mb-2">
            <div class="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
              ${icon('star', 'w-3.5 h-3.5 text-amber-500', true)}
              <span>${item.rating.toFixed(1)}</span>
              <span class="text-zinc-600 dark:text-zinc-400 font-normal">(${item.reviewCount.toLocaleString('id-ID')})</span>
            </div>
            <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              ${escapeHtml(item.priceRange)}
            </span>
          </div>

          <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100">
            ${escapeHtml(item.name)}
          </h3>
          <p class="mt-2 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-3">
            ${escapeHtml(item.flavorDesc)}
          </p>

          ${
            item.spots?.length
              ? `
            <div class="mt-4 pt-3.5 border-t border-stone-200/80 dark:border-zinc-800 space-y-2">
              <p class="text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
                Warung / Tempat Legendaris
              </p>
              ${item.spots
                .map(
                  (spot) => `
                <div class="flex items-center justify-between gap-2 text-xs bg-stone-50 dark:bg-zinc-800/70 rounded-xl p-2.5 border border-stone-200 dark:border-zinc-700">
                  <div class="min-w-0">
                    <p class="font-semibold text-zinc-900 dark:text-zinc-100 truncate">${escapeHtml(spot.name)}</p>
                    <p class="text-zinc-600 dark:text-zinc-400 truncate mt-0.5">${escapeHtml(spot.openHours)} • ${escapeHtml(spot.address)}</p>
                  </div>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="shrink-0 inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold transition-colors"
                    aria-label="Arahkan ke Google Maps untuk ${escapeHtml(spot.name)}"
                  >
                    ${icon('navigation', 'w-3 h-3')}
                    <span>Peta</span>
                  </a>
                </div>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>
      </div>
    </article>
  `;
}

/**
 * Unified Card Ringkas untuk Sorotan Paket Wisata di Beranda
 */
export function renderPackageHighlightCard(pkg, agency) {
  const saved = isWishlisted(pkg.id, 'package');
  return `
    <article
      data-motion-card="true"
      class="group rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors duration-300 flex flex-col"
    >
      <div class="relative aspect-video overflow-hidden bg-stone-100 dark:bg-zinc-800">
        ${renderSmartImage(
          pkg.image,
          pkg.title,
          'Wisata Alam',
          'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
        )}
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/35 via-transparent to-zinc-950/15"></div>
        <div class="absolute inset-x-0 top-0 p-3 flex items-start justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/95 dark:bg-zinc-950/90 text-emerald-800 dark:text-emerald-300 border border-stone-200/80 dark:border-zinc-800 shadow-sm">
              ${icon('calendar', 'w-3 h-3')}
              <span>${escapeHtml(pkg.duration)}</span>
            </span>
            ${
              pkg.isBestSeller
                ? `<span class="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-400 text-zinc-950 shadow-sm">Terlaris</span>`
                : ''
            }
          </div>
          ${renderWishlistButton(pkg.id, 'package', saved, pkg.title)}
        </div>
      </div>

      <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div class="flex items-center justify-between gap-2 text-xs mb-2">
            <span class="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
              ${icon('shield-check', 'w-3.5 h-3.5')}
              <span class="truncate max-w-[180px]">${escapeHtml(agency?.name || 'Mitra Resmi')}</span>
            </span>
            <span class="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
              ${icon('star', 'w-3.5 h-3.5 text-amber-500', true)}
              ${pkg.rating.toFixed(1)}
            </span>
          </div>
          <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100 line-clamp-2">
            ${escapeHtml(pkg.title)}
          </h3>
          <p class="mt-2 text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed">
            ${escapeHtml(pkg.routeSummary)}
          </p>
        </div>

        <div class="pt-4 border-t border-stone-200/80 dark:border-zinc-800 flex items-center justify-between gap-3">
          <div>
            <span class="block text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-semibold">Mulai Dari</span>
            <span class="font-heading font-bold text-base text-emerald-700 dark:text-emerald-400">
              ${formatRupiah(pkg.pricePerPax)} <span class="text-xs font-normal text-zinc-600 dark:text-zinc-400">/ pax</span>
            </span>
          </div>
          <a
            href="#/biro"
            class="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors duration-200"
          >
            <span>Lihat Paket</span>
            ${icon('arrow-right', 'w-3.5 h-3.5')}
          </a>
        </div>
      </div>
    </article>
  `;
}
