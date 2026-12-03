import { icon } from './icons.js';
import { escapeHtml, formatRupiah, renderSmartImage } from './helpers.js';
import { FACILITY_META } from '../data/schema.js';
import { buildGoogleMapsUrl, formatDistanceKm } from '../core/geo.js';
import { getDestinationCrossLinks } from '../core/filters.js';
import { isWishlisted } from '../core/storage.js';

export function renderDestinationDetailModal({
  destination,
  activeImageIndex = 0,
  activeCrossTab = 'culinary',
  datasets,
}) {
  if (!destination) return '';

  const images = destination.images?.length ? destination.images : [''];
  const safeIdx = Math.min(Math.max(activeImageIndex, 0), images.length - 1);
  const mainImg = images[safeIdx];
  const saved = isWishlisted(destination.id, 'destination');
  const mapsUrl = buildGoogleMapsUrl(destination.coordinates.lat, destination.coordinates.lng);
  const cross = getDestinationCrossLinks(destination, datasets);

  return `
    <div
      id="destination-detail-modal"
      class="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 bg-zinc-950/60 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      data-modal-backdrop="detail"
    >
      <div
        data-lenis-prevent
        class="relative w-full max-w-4xl max-h-[100dvh] sm:max-h-[90vh] overflow-y-auto bg-white dark:bg-zinc-900 sm:rounded-3xl border border-stone-200 dark:border-zinc-800 shadow-2xl animate-scaleIn transition-colors duration-300"
      >
        <!-- Sticky Top Bar -->
        <div class="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 py-4 bg-white dark:bg-zinc-900 border-b border-stone-200 dark:border-zinc-800">
          <div class="min-w-0">
            <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <span>${escapeHtml(destination.region)}</span>
              <span aria-hidden="true">•</span>
              <span>${escapeHtml(destination.category)}</span>
            </div>
            <h2 id="detail-modal-title" class="font-heading font-bold text-lg sm:text-xl text-zinc-900 dark:text-zinc-100 truncate">
              ${escapeHtml(destination.name)}
            </h2>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <button
              type="button"
              data-action="toggle-wishlist"
              data-id="${escapeHtml(destination.id)}"
              data-kind="destination"
              aria-pressed="${saved}"
              aria-label="${saved ? 'Hapus dari Rencana Liburanku' : 'Simpan ke Rencana Liburanku'}"
              class="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                saved
                  ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-700'
                  : 'bg-stone-50 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-100 border-stone-200 dark:border-zinc-700 hover:border-rose-500'
              }"
            >
              ${icon('heart', 'w-4 h-4', saved)}
              <span class="hidden sm:inline">${saved ? 'Tersimpan' : 'Simpan'}</span>
            </button>

            <button
              type="button"
              data-action="close-detail-modal"
              class="w-11 h-11 rounded-xl bg-stone-100 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 hover:bg-stone-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 flex items-center justify-center transition-colors"
              aria-label="Tutup detail destinasi"
            >
              ${icon('x', 'w-5 h-5')}
            </button>
          </div>
        </div>

        <div class="p-5 sm:p-7 space-y-8">
          <!-- Interactive Photo Gallery -->
          <div class="space-y-3">
            <div class="relative aspect-video rounded-2xl overflow-hidden bg-stone-100 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-800">
              ${renderSmartImage(mainImg, destination.name, destination.category, 'w-full h-full object-cover')}
              <div class="absolute bottom-3 left-3 flex items-center gap-2">
                <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-950/85 text-white">
                  ${icon('star', 'w-3.5 h-3.5 text-amber-400', true)}
                  ${destination.rating.toFixed(1)} (${destination.reviewCount.toLocaleString('id-ID')} ulasan)
                </span>
              </div>
            </div>

            ${
              images.length > 1
                ? `
              <div class="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                ${images
                  .map(
                    (imgUrl, idx) => `
                  <button
                    type="button"
                    data-action="select-gallery-image"
                    data-index="${idx}"
                    aria-label="Pilih foto ${idx + 1}"
                    class="aspect-video rounded-xl overflow-hidden border-2 transition ${
                      idx === safeIdx
                        ? 'border-emerald-700 ring-2 ring-emerald-700/30'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }"
                  >
                    ${renderSmartImage(imgUrl, `${destination.name} foto ${idx + 1}`, destination.category)}
                  </button>
                `
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>

          <!-- Info Grid: Description + Operational & HTM -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div class="lg:col-span-2 space-y-6">
              <div>
                <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100 mb-2">
                  Tentang Destinasi
                </h3>
                <p class="text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  ${escapeHtml(destination.fullDesc)}
                </p>
              </div>

              <!-- Fasilitas -->
              <div>
                <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100 mb-3">
                  Fasilitas Tersedia
                </h3>
                <div class="flex flex-wrap gap-2.5">
                  ${(destination.facilities || [])
                    .map((facKey) => {
                      const meta = FACILITY_META[facKey] || { label: facKey, icon: 'check' };
                      return `
                      <span class="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-stone-50 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200">
                        ${icon(meta.icon, 'w-4 h-4 text-emerald-700 dark:text-emerald-400')}
                        <span>${escapeHtml(meta.label)}</span>
                      </span>
                    `;
                    })
                    .join('')}
                </div>
              </div>

              <!-- Ulasan Pengunjung -->
              <div>
                <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100 mb-3">
                  Ulasan Pengunjung
                </h3>
                <div class="space-y-3">
                  ${(destination.reviews || [])
                    .map(
                      (rev) => `
                    <div class="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-800">
                      <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="font-semibold text-sm text-zinc-900 dark:text-zinc-100">${escapeHtml(rev.author)}</span>
                        <span class="text-xs text-zinc-600 dark:text-zinc-400">${escapeHtml(rev.date)}</span>
                      </div>
                      <div class="flex items-center gap-1 text-amber-500 mb-1.5" aria-label="Rating ${rev.rating} dari 5">
                        ${Array.from({ length: rev.rating })
                          .map(() => icon('star', 'w-3.5 h-3.5', true))
                          .join('')}
                      </div>
                      <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">"${escapeHtml(rev.comment)}"</p>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            </div>

            <!-- Sidebar Operational & HTM -->
            <div class="space-y-4">
              <div class="rounded-2xl bg-stone-50 dark:bg-zinc-800/80 border border-stone-200 dark:border-zinc-700 p-5 space-y-4">
                <div>
                  <span class="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Jam Operasional</span>
                  <p class="mt-1 flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    ${icon('clock', 'w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0')}
                    <span>${escapeHtml(destination.openHours)}</span>
                  </p>
                </div>

                <div class="pt-3 border-t border-stone-200 dark:border-zinc-700">
                  <span class="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Rincian Harga Tiket Masuk (HTM)</span>
                  <ul class="mt-2 space-y-2">
                    ${(destination.priceDetails || [])
                      .map(
                        (row) => `
                      <li class="flex items-start justify-between gap-2 text-xs">
                        <span class="text-zinc-700 dark:text-zinc-300">${escapeHtml(row.label)}</span>
                        <span class="font-semibold text-zinc-900 dark:text-zinc-100 shrink-0">${escapeHtml(row.value)}</span>
                      </li>
                    `
                      )
                      .join('')}
                  </ul>
                </div>

                <div class="pt-3 border-t border-stone-200 dark:border-zinc-700">
                  <span class="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Koordinat GPS</span>
                  <p class="mt-1 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                    ${destination.coordinates.lat.toFixed(4)}, ${destination.coordinates.lng.toFixed(4)}
                  </p>
                </div>

                <a
                  href="${mapsUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                >
                  ${icon('navigation', 'w-4 h-4')}
                  <span>Buka Rute di Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Sekitar Destinasi Ini -->
          <div class="pt-6 border-t border-stone-200 dark:border-zinc-800">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  ${icon('map-pin', 'w-3.5 h-3.5')}
                  <span>Rekomendasi Terdekat</span>
                </span>
                <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100">
                  Sekitar Destinasi Ini
                </h3>
              </div>

              <div role="tablist" aria-label="Rekomendasi sekitar destinasi" class="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 self-start">
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeCrossTab === 'culinary'}"
                  data-action="switch-cross-tab"
                  data-tab="culinary"
                  class="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeCrossTab === 'culinary'
                      ? 'bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                  }"
                >
                  Kuliner (${cross.nearbyCulinary.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeCrossTab === 'nearby'}"
                  data-action="switch-cross-tab"
                  data-tab="nearby"
                  class="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeCrossTab === 'nearby'
                      ? 'bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                  }"
                >
                  Searah &le; 10 km (${cross.nearbyDestinations.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected="${activeCrossTab === 'packages'}"
                  data-action="switch-cross-tab"
                  data-tab="packages"
                  class="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeCrossTab === 'packages'
                      ? 'bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white'
                  }"
                >
                  Paket Wisata (${cross.matchingPackages.length})
                </button>
              </div>
            </div>

            ${renderCrossTabContent(activeCrossTab, cross)}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCrossTabContent(tab, cross) {
  if (tab === 'culinary') {
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        ${cross.nearbyCulinary
          .map(
            (kul) => `
          <div class="flex items-center gap-3.5 p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-700">
            <div class="w-20 h-16 rounded-xl overflow-hidden shrink-0 bg-stone-200 dark:bg-zinc-700">
              ${renderSmartImage(kul.image, kul.name, kul.type)}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-amber-700 dark:text-amber-400">${escapeHtml(kul.type)}</span>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  ${icon('map-pin', 'w-3 h-3')}
                  <span>${formatDistanceKm(kul.distanceFromDestKm)}</span>
                </span>
              </div>
              <p class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">${escapeHtml(kul.name)}</p>
              <p class="text-xs text-zinc-600 dark:text-zinc-400 truncate">${escapeHtml(kul.priceRange)}</p>
            </div>
            <a
              href="${buildGoogleMapsUrl(kul.coordinates.lat, kul.coordinates.lng)}"
              target="_blank"
              rel="noopener noreferrer"
              class="shrink-0 w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-700 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-700 hover:text-white flex items-center justify-center transition-colors"
              aria-label="Buka peta kuliner ${escapeHtml(kul.name)}"
            >
              ${icon('navigation', 'w-4 h-4')}
            </a>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  if (tab === 'nearby') {
    if (!cross.nearbyDestinations.length) {
      return `
        <div class="p-6 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 border border-dashed border-stone-300 dark:border-zinc-700 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Belum ada destinasi lain dalam radius 10 km dari titik ini. Cek rute di direktori utama untuk eksplorasi antar kecamatan.
        </div>
      `;
    }
    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        ${cross.nearbyDestinations
          .map(
            (other) => `
          <button
            type="button"
            data-action="open-destination"
            data-id="${escapeHtml(other.id)}"
            class="flex items-center gap-3.5 p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-700 hover:border-emerald-600 text-left transition-colors"
          >
            <div class="w-20 h-16 rounded-xl overflow-hidden shrink-0 bg-stone-200 dark:bg-zinc-700">
              ${renderSmartImage(other.images?.[0], other.name, other.category)}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(other.category)}</span>
                <span class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                  ${icon('map-pin', 'w-3 h-3')}
                  <span>${formatDistanceKm(other.distanceFromDestKm)}</span>
                </span>
              </div>
              <p class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">${escapeHtml(other.name)}</p>
              <p class="text-xs text-zinc-600 dark:text-zinc-400">${escapeHtml(other.priceLabel || formatRupiah(other.price))}</p>
            </div>
            ${icon('chevron-right', 'w-4 h-4 text-zinc-500 shrink-0')}
          </button>
        `
          )
          .join('')}
      </div>
    `;
  }

  if (!cross.matchingPackages.length) {
    return `
      <div class="p-6 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 border border-dashed border-stone-300 dark:border-zinc-700 text-center text-sm text-zinc-600 dark:text-zinc-400">
        Destinasi ini dapat dikunjungi mandiri atau melalui permintaan custom trip di halaman <a href="#/biro" data-action="close-detail-modal" class="text-emerald-700 dark:text-emerald-400 font-semibold underline">Biro Perjalanan</a>.
      </div>
    `;
  }

  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      ${cross.matchingPackages
        .map(
          (pkg) => `
        <div class="p-4 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-700 flex flex-col justify-between gap-3">
          <div>
            <div class="flex items-center justify-between gap-2 text-xs mb-1">
              <span class="px-2 py-0.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">${escapeHtml(pkg.duration)}</span>
              <span class="text-emerald-700 dark:text-emerald-400 font-semibold">${escapeHtml(pkg.agency?.name || '')}</span>
            </div>
            <h4 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100">${escapeHtml(pkg.title)}</h4>
            <p class="text-xs text-zinc-600 dark:text-zinc-400 mt-1">${escapeHtml(pkg.routeSummary)}</p>
          </div>
          <div class="flex items-center justify-between pt-2 border-t border-stone-200 dark:border-zinc-700">
            <span class="font-heading font-bold text-sm text-emerald-700 dark:text-emerald-400">${formatRupiah(pkg.pricePerPax)}/pax</span>
            <a href="#/biro" data-action="close-detail-modal" class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              <span>Detail Paket</span>
              ${icon('arrow-right', 'w-3.5 h-3.5')}
            </a>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}
