import { icon } from '../ui/icons.js';
import {
  escapeHtml,
  formatRupiah,
  renderSmartImage,
  renderEmptyState,
} from '../ui/helpers.js';
import { isWishlisted } from '../core/storage.js';
import { buildGoogleMapsUrl } from '../core/geo.js';

export function buildPackageWhatsappUrl(agency, pkg, dateStr, paxCount) {
  const safeDate = dateStr || 'Fleksibel (Mohon info jadwal tersedia)';
  const safePax = Math.max(Number(paxCount) || pkg.minPax || 2, 1);
  const text = [
    `Halo *${agency?.name || 'Admin Biro Wisata'}*,`,
    `Saya tertarik memesan paket wisata dari *Jateng Explore*:`,
    ``,
    `• *Nama Paket:* ${pkg.title} (${pkg.duration})`,
    `• *Tanggal Rencana:* ${safeDate}`,
    `• *Jumlah Peserta:* ${safePax} orang`,
    `• *Harga Tercantum:* ${formatRupiah(pkg.pricePerPax)} / pax`,
    ``,
    `Mohon informasi ketersediaan kuota dan rincian pembayarannya. Terima kasih!`,
  ].join('\n');

  const phone = agency?.whatsapp || '6281234560101';
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function renderAgenciesPage({
  datasets,
  agencyFilter,
  packageSearch,
  openAccordions,
  bookingDrafts,
}) {
  const { agencies, packages, destinations } = datasets;
  const agencyMap = new Map(agencies.map((a) => [a.id, a]));
  const destMap = new Map(destinations.map((d) => [d.id, d]));

  const q = String(packageSearch || '').toLowerCase().trim();
  const filteredPackages = packages.filter((pkg) => {
    if (agencyFilter && agencyFilter !== 'all' && pkg.agencyId !== agencyFilter) {
      return false;
    }
    if (q) {
      const ag = agencyMap.get(pkg.agencyId);
      const hay = [
        pkg.title,
        pkg.duration,
        pkg.routeSummary,
        ag?.name || '',
        ag?.region || '',
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const todayStr = new Date().toISOString().split('T')[0];

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <!-- Header -->
      <div class="max-w-3xl">
        <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Mitra Resmi Jawa Tengah</span>
        <h1
          data-gsap-words="true"
          data-gsap-hero="true"
          class="font-heading font-extrabold text-3xl sm:text-4xl text-zinc-900 dark:text-zinc-100 mt-1"
        >
          Biro Perjalanan &amp; Paket Wisata Terverifikasi
        </h1>
        <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">
          Pilih operator lokal berizin resmi di Jawa Tengah, pelajari detail itinerary harian, fasilitas Include dan Exclude, lalu pesan langsung via WhatsApp dengan format otomatis.
        </p>
      </div>

      <!-- Verified Agencies Section -->
      <section aria-labelledby="heading-agencies">
        <div class="flex items-center justify-between gap-3 mb-4">
          <h2
            id="heading-agencies"
            data-gsap-words="true"
            class="font-heading font-bold text-xl text-zinc-900 dark:text-zinc-100"
          >
            Daftar Biro Perjalanan Terverifikasi (${agencies.length})
          </h2>
          ${
            agencyFilter !== 'all'
              ? `<button type="button" data-action="filter-agency" data-agency="all" class="min-h-[40px] px-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">Tampilkan Semua Agen</button>`
              : ''
          }
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${agencies
            .map((ag) => {
              const selected = agencyFilter === ag.id;
              return `
              <div
                data-motion-card="true"
                class="rounded-2xl p-5 bg-white dark:bg-zinc-900 border transition-colors flex flex-col justify-between gap-4 card-elevation ${
                  selected
                    ? 'border-emerald-700 ring-2 ring-emerald-700/20'
                    : 'border-stone-200 dark:border-zinc-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60'
                }"
              >
                <div class="space-y-3">
                  <div class="flex items-start justify-between gap-2">
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                      ${icon('shield-check', 'w-3.5 h-3.5')}
                      <span>${escapeHtml(ag.verified)}</span>
                    </span>
                    <span class="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 shrink-0">
                      ${icon('star', 'w-3.5 h-3.5 text-amber-500', true)}
                      ${ag.rating.toFixed(1)}
                      <span class="text-zinc-600 dark:text-zinc-400 font-normal">(${ag.reviewCount})</span>
                    </span>
                  </div>

                  <div>
                    <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100">${escapeHtml(ag.name)}</h3>
                    <p class="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">${escapeHtml(ag.region)} • ${escapeHtml(ag.address)}</p>
                  </div>

                  <p class="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    ${escapeHtml(ag.description)}
                  </p>
                </div>

                <div class="pt-3 border-t border-stone-200 dark:border-zinc-800 flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <a
                      href="mailto:${escapeHtml(ag.email)}"
                      class="w-11 h-11 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 flex items-center justify-center transition-colors"
                      aria-label="Kirim email ke ${escapeHtml(ag.name)}"
                    >
                      ${icon('mail', 'w-4 h-4')}
                    </a>
                    <a
                      href="${buildGoogleMapsUrl(ag.coordinates.lat, ag.coordinates.lng)}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="w-11 h-11 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:text-emerald-700 flex items-center justify-center transition-colors"
                      aria-label="Lokasi kantor ${escapeHtml(ag.name)} di Google Maps"
                    >
                      ${icon('map-pin', 'w-4 h-4')}
                    </a>
                  </div>

                  <button
                    type="button"
                    data-action="filter-agency"
                    data-agency="${selected ? 'all' : escapeHtml(ag.id)}"
                    class="min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      selected
                        ? 'bg-emerald-700 text-white'
                        : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-700 hover:text-white'
                    }"
                  >
                    ${selected ? 'Filter Aktif' : 'Lihat Paket Agen'}
                  </button>
                </div>
              </div>
            `;
            })
            .join('')}
        </div>
      </section>

      <!-- Packages List -->
      <section aria-labelledby="heading-packages" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2
            id="heading-packages"
            data-gsap-words="true"
            class="font-heading font-bold text-2xl text-zinc-900 dark:text-zinc-100"
          >
            Katalog Paket Wisata (${filteredPackages.length})
          </h2>

          <div class="relative w-full sm:w-80">
            <label for="agency-package-search" class="sr-only">Cari paket wisata, rute, atau kota</label>
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400">
              ${icon('search', 'w-4 h-4')}
            </span>
            <input
              id="agency-package-search"
              type="search"
              data-agency-search="true"
              value="${escapeHtml(packageSearch)}"
              placeholder="Cari paket wisata, rute, atau kota..."
              class="w-full min-h-[44px] pl-10 pr-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
            />
          </div>
        </div>

        ${
          filteredPackages.length === 0
            ? renderEmptyState({
                title: 'Paket wisata tidak ditemukan',
                description: 'Atur ulang pilihan biro perjalanan atau gunakan kata kunci rute yang berbeda.',
                actionAttr: 'data-action="reset-agency-filters"',
              })
            : `
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-7">
            ${filteredPackages
              .map((pkg) => {
                const ag = agencyMap.get(pkg.agencyId);
                const saved = isWishlisted(pkg.id, 'package');
                const draft = bookingDrafts[pkg.id] || {
                  date: '',
                  pax: pkg.minPax || 2,
                };
                const waUrl = buildPackageWhatsappUrl(ag, pkg, draft.date, draft.pax);
                const dateId = `pkg-date-${pkg.id}`;
                const paxId = `pkg-pax-${pkg.id}`;

                return `
                <article
                  data-motion-card="true"
                  class="rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation flex flex-col"
                >
                  <!-- Cover 16:9 -->
                  <div class="relative aspect-video overflow-hidden bg-stone-100 dark:bg-zinc-800 group">
                    ${renderSmartImage(
                      pkg.image,
                      pkg.title,
                      'Wisata Alam',
                      'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                    )}
                    <div class="absolute inset-x-0 top-0 p-4 flex items-start justify-between gap-2">
                      <div class="flex flex-wrap gap-1.5">
                        <span class="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-700 text-white">
                          ${icon('calendar', 'w-3.5 h-3.5')}
                          <span>${escapeHtml(pkg.duration)}</span>
                        </span>
                        ${
                          pkg.isBestSeller
                            ? `<span class="px-3 py-1 rounded-lg text-xs font-bold bg-amber-400 text-zinc-950">Terlaris</span>`
                            : ''
                        }
                      </div>
                      <button
                        type="button"
                        data-action="toggle-wishlist"
                        data-id="${escapeHtml(pkg.id)}"
                        data-kind="package"
                        aria-pressed="${saved}"
                        aria-label="Simpan paket ${escapeHtml(pkg.title)}"
                        class="w-11 h-11 rounded-xl flex items-center justify-center border transition-colors ${
                          saved
                            ? 'bg-rose-600 text-white border-rose-500'
                            : 'bg-white/95 dark:bg-zinc-900/95 border-stone-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:text-rose-600'
                        }"
                      >
                        ${icon('heart', 'w-4 h-4', saved)}
                      </button>
                    </div>
                  </div>

                  <div class="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div class="space-y-4">
                      <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          ${icon('shield-check', 'w-4 h-4')}
                          <span>${escapeHtml(ag?.name || 'Biro Resmi')}</span>
                        </span>
                        <div class="text-right">
                          <span class="font-heading font-extrabold text-xl text-emerald-700 dark:text-emerald-400">
                            ${formatRupiah(pkg.pricePerPax)}
                          </span>
                          <span class="text-xs text-zinc-600 dark:text-zinc-400">/ pax (min. ${pkg.minPax} org)</span>
                        </div>
                      </div>

                      <div>
                        <h3 class="font-heading font-bold text-xl text-zinc-900 dark:text-zinc-100">
                          ${escapeHtml(pkg.title)}
                        </h3>
                        <p class="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                          <strong>Rute:</strong> ${escapeHtml(pkg.routeSummary)}
                        </p>
                        <div class="flex flex-wrap gap-1.5 mt-2.5">
                          ${(pkg.destinationIds || [])
                            .map((dId) => {
                              const d = destMap.get(dId);
                              if (!d) return '';
                              return `
                              <button
                                type="button"
                                data-action="open-destination"
                                data-id="${escapeHtml(d.id)}"
                                class="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800 hover:bg-emerald-700 hover:text-white transition-colors"
                              >
                                ${icon('map-pin', 'w-3 h-3')}
                                <span>${escapeHtml(d.name)}</span>
                              </button>
                            `;
                            })
                            .join('')}
                        </div>
                      </div>

                      <!-- Accordion Itinerary Harian -->
                      <div class="space-y-2">
                        <p class="text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Itinerary Harian</p>
                        ${pkg.itinerary
                          .map((dayObj, idx) => {
                            const accKey = `${pkg.id}-day-${idx}`;
                            const isOpen = Boolean(openAccordions[accKey]);
                            return `
                            <div class="rounded-xl border border-stone-200 dark:border-zinc-700 overflow-hidden bg-stone-50 dark:bg-zinc-800/50">
                              <button
                                type="button"
                                data-action="toggle-accordion"
                                data-key="${escapeHtml(accKey)}"
                                aria-expanded="${isOpen}"
                                class="w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-2 text-left text-xs font-bold text-zinc-900 dark:text-zinc-100 hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors"
                              >
                                <span>${escapeHtml(dayObj.day)}</span>
                                ${icon(
                                  'chevron-down',
                                  `w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`
                                )}
                              </button>
                              ${
                                isOpen
                                  ? `
                                <ul class="px-4 py-3 space-y-1.5 bg-white dark:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-300 border-t border-stone-200 dark:border-zinc-700">
                                  ${dayObj.activities
                                    .map(
                                      (act) => `
                                    <li class="flex items-start gap-2">
                                      <span class="w-1.5 h-1.5 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-1.5 shrink-0"></span>
                                      <span>${escapeHtml(act)}</span>
                                    </li>
                                  `
                                    )
                                    .join('')}
                                </ul>
                              `
                                  : ''
                              }
                            </div>
                          `;
                          })
                          .join('')}
                      </div>

                      <!-- Include & Exclude -->
                      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div class="p-3.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-900">
                          <p class="font-bold text-emerald-800 dark:text-emerald-300 mb-2">Termasuk (Include)</p>
                          <ul class="space-y-1 text-zinc-800 dark:text-zinc-200">
                            ${pkg.includes
                              .map(
                                (inc) => `
                              <li class="flex items-start gap-1.5">
                                ${icon('check', 'w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5')}
                                <span>${escapeHtml(inc)}</span>
                              </li>
                            `
                              )
                              .join('')}
                          </ul>
                        </div>

                        <div class="p-3.5 rounded-2xl bg-stone-50 dark:bg-zinc-800/60 border border-stone-200 dark:border-zinc-700">
                          <p class="font-bold text-zinc-800 dark:text-zinc-200 mb-2">Belum Termasuk (Exclude)</p>
                          <ul class="space-y-1 text-zinc-600 dark:text-zinc-300">
                            ${pkg.excludes
                              .map(
                                (exc) => `
                              <li class="flex items-start gap-1.5">
                                ${icon('x', 'w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 shrink-0 mt-0.5')}
                                <span>${escapeHtml(exc)}</span>
                              </li>
                            `
                              )
                              .join('')}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <!-- WhatsApp Booking Box -->
                    <div class="pt-4 border-t border-stone-200 dark:border-zinc-800 space-y-3">
                      <div class="grid grid-cols-2 gap-2.5 p-3 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-700">
                        <div>
                          <label for="${escapeHtml(dateId)}" class="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Tanggal Rencana</label>
                          <input
                            id="${escapeHtml(dateId)}"
                            type="date"
                            min="${todayStr}"
                            value="${escapeHtml(draft.date)}"
                            data-booking-input="date"
                            data-pkg-id="${escapeHtml(pkg.id)}"
                            class="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-stone-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100"
                          />
                        </div>
                        <div>
                          <label for="${escapeHtml(paxId)}" class="block text-[11px] font-semibold text-zinc-700 dark:text-zinc-300 mb-1">Jumlah Peserta (Pax)</label>
                          <input
                            id="${escapeHtml(paxId)}"
                            type="number"
                            min="1"
                            max="100"
                            value="${escapeHtml(draft.pax)}"
                            data-booking-input="pax"
                            data-pkg-id="${escapeHtml(pkg.id)}"
                            class="w-full min-h-[40px] px-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-stone-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100"
                          />
                        </div>
                      </div>

                      <a
                        href="${waUrl}"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-wa-link="${escapeHtml(pkg.id)}"
                        class="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
                      >
                        ${icon('message-circle', 'w-4 h-4')}
                        <span>Pesan via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              `;
              })
              .join('')}
          </div>
        `
        }
      </section>
    </div>
  `;
}
