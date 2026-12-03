import { icon } from '../ui/icons.js';
import { escapeHtml, formatRupiah, renderSmartImage } from '../ui/helpers.js';
import {
  renderDestinationCard,
  renderCulinaryCard,
  renderPackageHighlightCard,
} from '../ui/card.js';
import {
  CORRIDORS,
  REGIONS,
  DESTINATION_CATEGORIES,
  MOOD_CURATIONS,
} from '../data/schema.js';
import {
  filterDestinations,
  getPersonalizedDestinations,
  globalSmartSearch,
} from '../core/filters.js';

export function renderHomePage({ datasets, state, homeState }) {
  const { destinations, culinary, agencies, packages } = datasets;
  const activeMood = homeState.activeMood || 'adem-pegunungan';
  const searchQuery = homeState.heroSearch || '';
  const heroRegion = homeState.heroRegion || 'all';
  const heroCategory = homeState.heroCategory || 'all';

  const regionCounts = destinations.reduce((acc, d) => {
    acc[d.region] = (acc[d.region] || 0) + 1;
    return acc;
  }, {});
  const corridorCounts = destinations.reduce((acc, d) => {
    acc[d.corridor] = (acc[d.corridor] || 0) + 1;
    return acc;
  }, {});

  const moodObj = MOOD_CURATIONS.find((m) => m.id === activeMood) || MOOD_CURATIONS[0];
  const moodResults = filterDestinations(
    destinations,
    { mood: moodObj.tag, sortBy: state.location?.active ? 'nearest' : 'popular' },
    state.location
  ).slice(0, 3);

  const personalized = getPersonalizedDestinations(destinations, state.history, 3);
  const personalizedWithDist = filterDestinations(
    personalized.items,
    { sortBy: state.location?.active ? 'nearest' : 'popular' },
    state.location
  );

  const popularDest = filterDestinations(
    destinations.filter((d) => d.isPopular),
    { sortBy: 'popular' },
    state.location
  ).slice(0, 3);

  const mustTryCulinary = culinary.filter((c) => c.isPopular).slice(0, 3);
  const agencyMap = new Map(agencies.map((a) => [a.id, a]));
  const bestPackages = packages.filter((p) => p.isBestSeller).slice(0, 3);

  const smartMatches = searchQuery.trim()
    ? globalSmartSearch(searchQuery, datasets)
    : null;
  const hasSmartResults =
    smartMatches &&
    (smartMatches.destinations.length ||
      smartMatches.culinary.length ||
      smartMatches.packages.length);

  const leadCorridor = CORRIDORS[0];
  const secondaryCorridors = CORRIDORS.slice(1);
  const moodLead = moodResults[0];
  const moodRest = moodResults.slice(1);

  return `
    <!-- Hero Editorial + Floating Search Bar -->
    <div class="relative -mt-20">
      <section class="relative overflow-hidden bg-zinc-950 pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-28">
        <div class="absolute inset-0">
          ${renderSmartImage(
            'https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur_Temple.jpg?width=1400',
            'Panorama Candi Borobudur di Magelang, Jawa Tengah',
            'Sejarah & Budaya',
            'w-full h-full object-cover opacity-65',
            { eager: true, fetchPriority: 'high', width: 1400, height: 788 }
          )}
          <div class="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/65 to-zinc-950/45"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <h1
              data-gsap-words="true"
              data-gsap-hero="true"
              class="font-heading font-extrabold text-[clamp(2.25rem,5vw,3.75rem)] text-white tracking-tight leading-[1.08]"
            >
              Temukan Pesona <span class="text-emerald-300">Jawa Tengah</span> Lebih Dekat
            </h1>

            <p class="mt-5 text-base sm:text-lg text-stone-200 leading-relaxed max-w-2xl">
              Dari kabut Dieng dan kemegahan Borobudur hingga pantai karst Kebumen dan bahari Karimunjawa, lengkap dengan estimasi jarak real-time, kuliner lokal, dan biro resmi.
            </p>

            <div class="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#/destinasi"
                class="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors active:scale-95"
              >
                <span>Lihat Direktori Destinasi</span>
                ${icon('arrow-right', 'w-4 h-4')}
              </a>
              <button
                type="button"
                data-action="find-nearby"
                class="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-zinc-900/80 hover:bg-zinc-900 text-white border border-white/30 text-sm font-semibold transition-colors active:scale-95"
              >
                ${icon('locate', 'w-4 h-4 text-emerald-300')}
                <span>Cari di Sekitar Saya</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Floating Clear Glass Search & Filter Bar -->
      <div class="relative z-30 -mt-12 sm:-mt-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative">
          <form
            data-action="hero-search-submit"
            class="p-3 sm:p-4 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl backdrop-saturate-150 border border-stone-200/90 dark:border-zinc-700/80 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center transition-colors duration-300"
          >
            <div class="md:col-span-5 relative flex items-center bg-white dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 rounded-xl px-3.5 min-h-[46px] focus-within:border-emerald-700 dark:focus-within:border-emerald-400 transition-colors">
              <label for="hero-smart-search" class="sr-only">Cari destinasi, kota, atau tag</label>
              <span class="text-zinc-500 dark:text-zinc-400 mr-2.5 shrink-0">${icon('search', 'w-4 h-4')}</span>
              <input
                id="hero-smart-search"
                type="search"
                value="${escapeHtml(searchQuery)}"
                placeholder="Cari destinasi, kota, atau tag (misal: Menganti, Dieng)..."
                autocomplete="off"
                class="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none"
              />
            </div>

            <div class="md:col-span-3">
              <label for="hero-region-select" class="sr-only">Pilih Wilayah</label>
              <select
                id="hero-region-select"
                class="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                <option value="all" ${heroRegion === 'all' ? 'selected' : ''}>Semua Kab/Kota</option>
                ${REGIONS.map(
                  (r) =>
                    `<option value="${escapeHtml(r.id)}" ${heroRegion === r.id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`
                ).join('')}
              </select>
            </div>

            <div class="md:col-span-2">
              <label for="hero-category-select" class="sr-only">Pilih Kategori</label>
              <select
                id="hero-category-select"
                class="w-full min-h-[46px] px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 transition-colors"
              >
                <option value="all" ${heroCategory === 'all' ? 'selected' : ''}>Semua Kategori</option>
                ${DESTINATION_CATEGORIES.map(
                  (cat) =>
                    `<option value="${escapeHtml(cat)}" ${heroCategory === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`
                ).join('')}
              </select>
            </div>

            <div class="md:col-span-2">
              <button
                type="submit"
                class="w-full min-h-[46px] py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors active:scale-95"
              >
                Cari Wisata
              </button>
            </div>
          </form>

          ${
            searchQuery.trim()
              ? `
            <div class="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 shadow-2xl z-40 overflow-hidden divide-y divide-stone-200 dark:divide-zinc-800 max-h-96 overflow-y-auto animate-scaleIn">
              ${
                !hasSmartResults
                  ? `<div class="p-5 text-center text-sm text-zinc-600 dark:text-zinc-400">Tidak ada hasil untuk "<strong>${escapeHtml(searchQuery)}</strong>". Tekan Enter untuk mencari di direktori.</div>`
                  : `
                ${
                  smartMatches.destinations.length
                    ? `
                  <div class="p-3">
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Destinasi Wisata</p>
                    ${smartMatches.destinations
                      .map(
                        (d) => `
                      <button type="button" data-action="open-destination" data-id="${escapeHtml(d.id)}" class="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-stone-100 dark:hover:bg-zinc-800 text-left transition-colors">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(d.name)}</p>
                          <p class="text-xs text-zinc-600 dark:text-zinc-400">${escapeHtml(d.region)} • ${escapeHtml(d.category)}</p>
                        </div>
                        <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(d.priceLabel)}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
                ${
                  smartMatches.culinary.length
                    ? `
                  <div class="p-3">
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Kuliner &amp; Oleh-Oleh</p>
                    ${smartMatches.culinary
                      .map(
                        (c) => `
                      <a href="#/kuliner?search=${encodeURIComponent(c.name)}" class="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(c.name)}</p>
                          <p class="text-xs text-zinc-600 dark:text-zinc-400">${escapeHtml(c.region)} • ${escapeHtml(c.type)}</p>
                        </div>
                        <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">${escapeHtml(c.priceRange)}</span>
                      </a>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
                ${
                  smartMatches.packages.length
                    ? `
                  <div class="p-3">
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Paket Wisata</p>
                    ${smartMatches.packages
                      .map(
                        (p) => `
                      <a href="#/biro" class="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-stone-100 dark:hover:bg-zinc-800 transition-colors">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(p.title)}</p>
                          <p class="text-xs text-zinc-600 dark:text-zinc-400">${escapeHtml(p.duration)}</p>
                        </div>
                        <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Lihat Paket</span>
                      </a>
                    `
                      )
                      .join('')}
                  </div>
                `
                    : ''
                }
              `
              }
            </div>
          `
              : ''
          }
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 mt-16">
      <!-- 1. Editorial Split: Jelajah Berdasarkan Wilayah (5 Kawasan) -->
      <section aria-labelledby="heading-regions" class="space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 dark:border-zinc-800 pb-5">
          <div>
            <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">5 Kawasan Pariwisata</span>
            <h2
              id="heading-regions"
              data-gsap-words="true"
              class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1"
            >
              Jelajah Berdasarkan Wilayah
            </h2>
          </div>
          <a href="#/destinasi" class="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline shrink-0">
            <span>Lihat Semua ${destinations.length} Destinasi</span>
            ${icon('arrow-right', 'w-4 h-4')}
          </a>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <!-- Featured Lead Corridor -->
          <a
            href="#/destinasi?corridor=${encodeURIComponent(leadCorridor.id)}"
            data-motion-card="true"
            class="lg:col-span-6 group relative min-h-[340px] rounded-2xl overflow-hidden border border-stone-200 dark:border-zinc-800 card-elevation flex flex-col justify-end p-6 sm:p-8"
          >
            <div class="absolute inset-0 bg-zinc-900">
              ${renderSmartImage(
                leadCorridor.image,
                leadCorridor.name,
                'Wisata Alam',
                'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-85'
              )}
              <div class="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/45 to-zinc-950/15"></div>
            </div>

            <div class="relative z-10 flex items-end justify-between gap-4">
              <div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-zinc-950/80 text-emerald-300 border border-white/15 mb-3">
                  ${icon('map-pin', 'w-3.5 h-3.5')}
                  <span>${corridorCounts[leadCorridor.id] || 0} Destinasi</span>
                </span>
                <h3 class="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  ${escapeHtml(leadCorridor.name)}
                </h3>
                <p class="text-sm text-stone-200 mt-1.5 max-w-md">
                  ${escapeHtml(leadCorridor.subtitle)}
                </p>
              </div>

              <span class="w-11 h-11 rounded-xl bg-emerald-700 group-hover:bg-emerald-600 text-white flex items-center justify-center shrink-0 transition-colors">
                ${icon('arrow-right', 'w-4 h-4')}
              </span>
            </div>
          </a>

          <!-- Structured Editorial List for Remaining 4 Corridors -->
          <div class="lg:col-span-6 grid grid-cols-1 gap-3.5">
            ${secondaryCorridors
              .map(
                (cor) => `
              <a
                href="#/destinasi?corridor=${encodeURIComponent(cor.id)}"
                data-motion-card="true"
                class="group flex items-center gap-4 p-3 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 hover:border-emerald-600/60 dark:hover:border-emerald-500/60 card-elevation transition-colors"
              >
                <div class="w-24 sm:w-28 aspect-video rounded-xl overflow-hidden shrink-0 bg-stone-100 dark:bg-zinc-800">
                  ${renderSmartImage(
                    cor.image,
                    cor.name,
                    'Wisata Alam',
                    'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  )}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <span>${corridorCounts[cor.id] || 0} Destinasi</span>
                  </div>
                  <h3 class="font-heading font-bold text-base sm:text-lg text-zinc-900 dark:text-zinc-100 truncate">
                    ${escapeHtml(cor.name)}
                  </h3>
                  <p class="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-1 mt-0.5">
                    ${escapeHtml(cor.subtitle)}
                  </p>
                </div>
                <span class="w-10 h-10 rounded-xl bg-stone-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 group-hover:bg-emerald-700 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  ${icon('chevron-right', 'w-4 h-4')}
                </span>
              </a>
            `
              )
              .join('')}
          </div>
        </div>

        <!-- Horizontal Regency Chips -->
        <div class="flex gap-2.5 overflow-x-auto pb-2 snap-x scrollbar-thin">
          ${REGIONS.map((reg) => {
            const count = regionCounts[reg.id] || 0;
            return `
              <a
                href="#/destinasi?region=${encodeURIComponent(reg.id)}"
                class="snap-start shrink-0 inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 hover:border-emerald-600 dark:hover:border-emerald-400 transition-colors"
              >
                <span class="font-heading font-semibold text-xs sm:text-sm text-zinc-800 dark:text-zinc-100">${escapeHtml(reg.name)}</span>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-stone-100 dark:bg-zinc-800 text-emerald-700 dark:text-emerald-400">
                  ${count}
                </span>
              </a>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 2. Asymmetric Showcase: Kurasi Mood / Gaya Liburan -->
      <section aria-labelledby="heading-mood" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Kurasi Gaya Liburan</span>
            <h2
              id="heading-mood"
              data-gsap-words="true"
              class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1"
            >
              Sesuaikan dengan Mood Perjalananmu
            </h2>
          </div>
          <a href="#/destinasi?mood=${encodeURIComponent(moodObj.tag)}" class="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            <span>Eksplorasi "${escapeHtml(moodObj.label)}"</span>
            ${icon('arrow-right', 'w-4 h-4')}
          </a>
        </div>

        <!-- Tab Selector Strip -->
        <div role="tablist" aria-label="Pilih mood liburan" class="flex flex-wrap gap-2">
          ${MOOD_CURATIONS.map((mood) => {
            const active = mood.id === activeMood;
            return `
              <button
                type="button"
                role="tab"
                aria-selected="${active}"
                data-action="select-mood"
                data-mood="${escapeHtml(mood.id)}"
                class="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-200 border-stone-200 dark:border-zinc-800 hover:border-emerald-600'
                }"
              >
                ${icon(mood.icon, 'w-4 h-4')}
                <span>${escapeHtml(mood.label)}</span>
              </button>
            `;
          }).join('')}
        </div>

        <p class="text-sm text-zinc-600 dark:text-zinc-300">
          ${escapeHtml(moodObj.subtitle)}
        </p>

        <!-- Asymmetric 2-Column Showcase -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          ${
            moodLead
              ? `<div class="lg:col-span-6 flex flex-col [&>article]:h-full">${renderDestinationCard(moodLead)}</div>`
              : ''
          }
          <div class="lg:col-span-6 flex flex-col gap-5 justify-between">
            ${moodRest
              .map(
                (d) => `
              <article
                data-motion-card="true"
                class="group flex-1 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation hover:border-emerald-600/60 dark:hover:border-emerald-500/60 transition-colors p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-center"
              >
                <div class="w-full sm:w-44 aspect-video rounded-xl overflow-hidden shrink-0 bg-stone-100 dark:bg-zinc-800">
                  ${renderSmartImage(
                    d.images?.[0],
                    d.name,
                    d.category,
                    'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                  )}
                </div>
                <div class="min-w-0 flex-1 space-y-2">
                  <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="font-semibold text-emerald-700 dark:text-emerald-400">${escapeHtml(d.region)} • ${escapeHtml(d.category)}</span>
                    <span class="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-amber-400">
                      ${icon('star', 'w-3.5 h-3.5 text-amber-500', true)}
                      ${d.rating.toFixed(1)}
                    </span>
                  </div>
                  <h3 class="font-heading font-bold text-lg text-zinc-900 dark:text-zinc-100 line-clamp-1">
                    ${escapeHtml(d.name)}
                  </h3>
                  <p class="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed">
                    ${escapeHtml(d.shortDesc)}
                  </p>
                  <div class="pt-1 flex items-center justify-between gap-3">
                    <span class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100">
                      ${escapeHtml(d.priceLabel || formatRupiah(d.price))}
                    </span>
                    <button
                      type="button"
                      data-action="open-destination"
                      data-id="${escapeHtml(d.id)}"
                      class="inline-flex items-center min-h-[40px] px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors"
                    >
                      Lihat Rute &amp; Info
                    </button>
                  </div>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 3. Editorial Band: Rekomendasi Untukmu -->
      <section aria-labelledby="heading-personal" class="rounded-3xl bg-stone-100 dark:bg-zinc-900/70 border border-stone-200 dark:border-zinc-800 p-6 sm:p-8 lg:p-10">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              ${escapeHtml(personalized.reason)}
            </span>
            <h2
              id="heading-personal"
              data-gsap-words="true"
              class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1"
            >
              Rekomendasi Untukmu
            </h2>
          </div>
          <a href="#/destinasi" class="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
            <span>Eksplorasi Direktori Lengkap</span>
            ${icon('arrow-right', 'w-4 h-4')}
          </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${personalizedWithDist.map((d) => renderDestinationCard(d)).join('')}
        </div>
      </section>

      <!-- 4. Sorotan Pilihan -->
      <section class="space-y-20">
        <!-- Destinasi Terpopuler -->
        <div>
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">Sorotan Pilihan</span>
              <h2 data-gsap-words="true" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">
                Destinasi Terpopuler
              </h2>
            </div>
            <a href="#/destinasi" class="inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              <span>Lihat Direktori</span>
              ${icon('chevron-right', 'w-4 h-4')}
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${popularDest.map((d) => renderDestinationCard(d)).join('')}
          </div>
        </div>

        <!-- Kuliner Wajib Coba -->
        <div>
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">Cita Rasa Khas</span>
              <h2 data-gsap-words="true" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">
                Kuliner Wajib Coba
              </h2>
            </div>
            <a href="#/kuliner" class="inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              <span>Semua Kuliner</span>
              ${icon('chevron-right', 'w-4 h-4')}
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${mustTryCulinary.map((c) => renderCulinaryCard(c)).join('')}
          </div>
        </div>

        <!-- Paket Wisata Terlaris -->
        <div>
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Mitra Resmi Terverifikasi</span>
              <h2 data-gsap-words="true" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">
                Paket Wisata Terlaris
              </h2>
            </div>
            <a href="#/biro" class="inline-flex items-center gap-1 min-h-[44px] text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
              <span>Semua Biro &amp; Paket</span>
              ${icon('chevron-right', 'w-4 h-4')}
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            ${bestPackages.map((p) => renderPackageHighlightCard(p, agencyMap.get(p.agencyId))).join('')}
          </div>
        </div>
      </section>
    </div>
  `;
}
