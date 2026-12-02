import { icon } from '../ui/icons.js';
import { escapeHtml, renderSmartImage } from '../ui/helpers.js';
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

  // Count destinations per region and per corridor
  const regionCounts = destinations.reduce((acc, d) => {
    acc[d.region] = (acc[d.region] || 0) + 1;
    return acc;
  }, {});
  const corridorCounts = destinations.reduce((acc, d) => {
    acc[d.corridor] = (acc[d.corridor] || 0) + 1;
    return acc;
  }, {});

  // Mood curated destinations
  const moodObj = MOOD_CURATIONS.find((m) => m.id === activeMood) || MOOD_CURATIONS[0];
  const moodResults = filterDestinations(
    destinations,
    { mood: moodObj.tag, sortBy: state.location?.active ? 'nearest' : 'popular' },
    state.location
  ).slice(0, 3);

  // Smart Personalization
  const personalized = getPersonalizedDestinations(destinations, state.history, 3);
  const personalizedWithDist = filterDestinations(
    personalized.items,
    { sortBy: state.location?.active ? 'nearest' : 'popular' },
    state.location
  );

  // Highlights
  const popularDest = filterDestinations(
    destinations.filter((d) => d.isPopular),
    { sortBy: 'popular' },
    state.location
  ).slice(0, 3);

  const mustTryCulinary = culinary.filter((c) => c.isPopular).slice(0, 3);
  const agencyMap = new Map(agencies.map((a) => [a.id, a]));
  const bestPackages = packages.filter((p) => p.isBestSeller).slice(0, 3);

  // Smart Search Dropdown
  const smartMatches = searchQuery.trim()
    ? globalSmartSearch(searchQuery, datasets)
    : null;
  const hasSmartResults =
    smartMatches &&
    (smartMatches.destinations.length ||
      smartMatches.culinary.length ||
      smartMatches.packages.length);

  return `
    <!-- 1. Immersive Hero Section + Floating Search & Filter Bar -->
    <div class="relative">
      <section class="relative overflow-hidden bg-zinc-950 pb-24 sm:pb-28 pt-16 sm:pt-24 lg:pt-28">
        <!-- Landscape Backdrop + Gradient Mesh Overlay (Tropical Emerald & Warm Zinc) -->
        <div class="absolute inset-0">
          ${renderSmartImage(
            'https://commons.wikimedia.org/wiki/Special:FilePath/Borobudur_Temple.jpg?width=1400',
            'Panorama Candi Borobudur Jawa Tengah',
            'Sejarah & Budaya',
            'w-full h-full object-cover opacity-60 scale-[1.02]'
          )}
          <div class="absolute inset-0 bg-gradient-to-br from-zinc-950/90 via-emerald-950/75 to-zinc-900/60"></div>
          <div class="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/25 blur-3xl"></div>
          <div class="pointer-events-none absolute bottom-0 left-1/4 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"></div>
        </div>

        <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl">
            <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-emerald-200 text-xs font-semibold mb-6">
              ${icon('sparkles', 'w-3.5 h-3.5 text-amber-400')}
              <span>${destinations.length} Destinasi Terkurasi • 5 Kawasan Pariwisata Jawa Tengah</span>
            </div>

            <h1 class="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
              Temukan Pesona <span class="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-300">Jawa Tengah</span> Lebih Dekat
            </h1>

            <p class="mt-5 text-base sm:text-lg text-stone-200/90 leading-relaxed max-w-2xl">
              Dari kabut Dieng dan kemegahan Borobudur hingga pantai karst Kebumen dan bahari Karimunjawa—lengkap dengan estimasi jarak real-time, kuliner legendaris, dan biro resmi.
            </p>

            <div class="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#/destinasi"
                class="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-lg shadow-emerald-600/30 transition-all duration-200 active:scale-95"
              >
                <span>Mulai Eksplorasi</span>
                ${icon('arrow-right', 'w-4 h-4')}
              </a>
              <button
                type="button"
                data-action="find-nearby"
                class="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md text-sm font-semibold transition-all duration-200 cursor-pointer active:scale-95"
              >
                ${icon('locate', 'w-4 h-4 text-emerald-300')}
                <span>Cari di Sekitar Saya</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Floating Clear Glass Search & Filter Bar anchored at bottom of Hero -->
      <div class="relative z-30 -mt-12 sm:-mt-14 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="relative">
          <!-- Ambient Emerald & Teal/Amber Glow Orbs behind Hero Form -->
          <div class="pointer-events-none -z-10 absolute -top-6 left-8 w-56 h-28 rounded-full bg-emerald-400/20 dark:bg-emerald-500/25 blur-3xl"></div>
          <div class="pointer-events-none -z-10 absolute -bottom-6 right-10 w-56 h-28 rounded-full bg-teal-300/15 dark:bg-amber-300/15 blur-3xl"></div>

          <form
            data-action="hero-search-submit"
            class="p-3 sm:p-4 rounded-3xl bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_8px_32px_rgba(24,24,27,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center transition-colors duration-300"
          >
            <!-- Search Input -->
            <div class="md:col-span-5 relative flex items-center bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 rounded-2xl px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-emerald-500/40 focus-within:border-emerald-500 transition">
              <span class="text-zinc-400 mr-2.5 shrink-0">${icon('search', 'w-4 h-4')}</span>
              <input
                id="hero-smart-search"
                type="search"
                value="${escapeHtml(searchQuery)}"
                placeholder="Cari destinasi, kota, atau tag (misal: Menganti, Dieng)..."
                autocomplete="off"
                class="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none"
              />
            </div>

            <!-- Region Filter -->
            <div class="md:col-span-3">
              <select
                id="hero-region-select"
                aria-label="Pilih Wilayah"
                class="w-full px-3.5 py-2.5 rounded-2xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
              >
                <option value="all" ${heroRegion === 'all' ? 'selected' : ''}>Semua Kab/Kota</option>
                ${REGIONS.map(
                  (r) =>
                    `<option value="${escapeHtml(r.id)}" ${heroRegion === r.id ? 'selected' : ''}>${escapeHtml(r.name)}</option>`
                ).join('')}
              </select>
            </div>

            <!-- Category Filter -->
            <div class="md:col-span-2">
              <select
                id="hero-category-select"
                aria-label="Pilih Kategori"
                class="w-full px-3.5 py-2.5 rounded-2xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-800 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
              >
                <option value="all" ${heroCategory === 'all' ? 'selected' : ''}>Semua Kategori</option>
                ${DESTINATION_CATEGORIES.map(
                  (cat) =>
                    `<option value="${escapeHtml(cat)}" ${heroCategory === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`
                ).join('')}
              </select>
            </div>

            <!-- Submit Button -->
            <div class="md:col-span-2">
              <button
                type="submit"
                class="w-full py-2.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition-all duration-200 cursor-pointer active:scale-95"
              >
                Temukan
              </button>
            </div>
          </form>

          <!-- Live Clear Glass Smart Search Results Dropdown -->
          ${
            searchQuery.trim()
              ? `
            <div class="absolute left-0 right-0 mt-2.5 rounded-2xl bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_12px_40px_rgba(24,24,27,0.16)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.55)] z-40 overflow-hidden divide-y divide-stone-200/60 dark:divide-white/10 max-h-96 overflow-y-auto animate-scaleIn">
              ${
                !hasSmartResults
                  ? `<div class="p-5 text-center text-sm text-zinc-500 dark:text-zinc-400">Tidak ada hasil untuk "<strong>${escapeHtml(searchQuery)}</strong>". Tekan Enter untuk mencari di direktori.</div>`
                  : `
                ${
                  smartMatches.destinations.length
                    ? `
                  <div class="p-3">
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">Destinasi Wisata</p>
                    ${smartMatches.destinations
                      .map(
                        (d) => `
                      <button type="button" data-action="open-destination" data-id="${escapeHtml(d.id)}" class="w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-white/60 dark:hover:bg-zinc-800/60 text-left transition cursor-pointer">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(d.name)}</p>
                          <p class="text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(d.region)} • ${escapeHtml(d.category)}</p>
                        </div>
                        <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">${escapeHtml(d.priceLabel)}</span>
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
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">Kuliner &amp; Oleh-Oleh</p>
                    ${smartMatches.culinary
                      .map(
                        (c) => `
                      <a href="#/kuliner?search=${encodeURIComponent(c.name)}" class="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-white/60 dark:hover:bg-zinc-800/60 transition">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(c.name)}</p>
                          <p class="text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(c.region)} • ${escapeHtml(c.type)}</p>
                        </div>
                        <span class="text-xs font-semibold text-amber-600 dark:text-amber-400">${escapeHtml(c.priceRange)}</span>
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
                    <p class="px-2 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-400">Paket Wisata</p>
                    ${smartMatches.packages
                      .map(
                        (p) => `
                      <a href="#/biro" class="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-white/60 dark:hover:bg-zinc-800/60 transition">
                        <div>
                          <p class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">${escapeHtml(p.title)}</p>
                          <p class="text-xs text-zinc-500 dark:text-zinc-400">${escapeHtml(p.duration)}</p>
                        </div>
                        <span class="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Lihat Paket</span>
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

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mt-16">
      <!-- 2. Bento Grid: Jelajah Berdasarkan Wilayah -->
      <section aria-labelledby="heading-regions" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">5 Kawasan Pariwisata</span>
            <h2 id="heading-regions" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">
              Jelajah Berdasarkan Wilayah
            </h2>
          </div>
          <a href="#/destinasi" class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1 shrink-0">
            <span>Lihat Semua ${destinations.length} Destinasi</span>
            ${icon('chevron-right', 'w-4 h-4')}
          </a>
        </div>

        <!-- Bento Grid 5 Koridor -->
        <div class="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4">
          ${CORRIDORS.map((cor, idx) => {
            const isHeroTile = idx < 2;
            const spanClass = isHeroTile
              ? 'md:col-span-3 lg:col-span-6 h-64 sm:h-72'
              : 'md:col-span-2 lg:col-span-4 h-56 sm:h-64';
            const totalInCorridor = corridorCounts[cor.id] || 0;

            return `
              <a
                href="#/destinasi?corridor=${encodeURIComponent(cor.id)}"
                class="group relative ${spanClass} rounded-3xl overflow-hidden border border-stone-200/80 dark:border-zinc-800 card-elevation transition-all duration-300 hover:-translate-y-1 flex flex-col justify-end p-6"
              >
                <div class="absolute inset-0 bg-zinc-900">
                  ${renderSmartImage(
                    cor.image,
                    cor.name,
                    'Wisata Alam',
                    'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out opacity-85'
                  )}
                  <div class="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-zinc-950/15"></div>
                </div>

                <div class="relative z-10 flex items-end justify-between gap-3">
                  <div>
                    <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/15 text-white backdrop-blur-md border border-white/20 mb-2.5">
                      ${icon('map-pin', 'w-3 h-3 text-emerald-300')}
                      <span>${totalInCorridor} Destinasi</span>
                    </span>
                    <h3 class="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                      ${escapeHtml(cor.name)}
                    </h3>
                    <p class="text-xs sm:text-sm text-stone-200/90 mt-1 line-clamp-1">
                      ${escapeHtml(cor.subtitle)}
                    </p>
                  </div>

                  <span class="w-10 h-10 rounded-full bg-white/15 group-hover:bg-emerald-500 text-white backdrop-blur-md flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5">
                    ${icon('arrow-right', 'w-4 h-4')}
                  </span>
                </div>
              </a>
            `;
          }).join('')}
        </div>

        <!-- Horizontal Regency Chips (Clear Glass) -->
        <div class="flex gap-2.5 overflow-x-auto pb-2 snap-x scrollbar-thin">
          ${REGIONS.map((reg) => {
            const count = regionCounts[reg.id] || 0;
            return `
              <a
                href="#/destinasi?region=${encodeURIComponent(reg.id)}"
                class="snap-start shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl border border-white/70 dark:border-white/15 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-sm transition-all duration-200"
              >
                <span class="font-heading font-bold text-xs sm:text-sm text-zinc-800 dark:text-zinc-100">${escapeHtml(reg.name)}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50/80 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
                  ${count}
                </span>
              </a>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 3. Bento Grid: Kurasi Mood / Gaya Liburan -->
      <section aria-labelledby="heading-mood" class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Kurasi Gaya Liburan</span>
            <h2 id="heading-mood" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">
              Sesuaikan dengan Mood Perjalananmu
            </h2>
          </div>
          <a href="#/destinasi?mood=${encodeURIComponent(moodObj.tag)}" class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
            <span>Eksplorasi "${escapeHtml(moodObj.label)}"</span>
            ${icon('arrow-right', 'w-4 h-4')}
          </a>
        </div>

        <!-- Asymmetric Bento Grid for 5 Moods -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          ${MOOD_CURATIONS.map((mood) => {
            const active = mood.id === activeMood;
            return `
              <button
                type="button"
                data-action="select-mood"
                data-mood="${escapeHtml(mood.id)}"
                class="${mood.bentoSpan} p-5 rounded-3xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between gap-4 ${
                  active
                    ? 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-emerald-400/50 shadow-[0_12px_32px_rgba(5,150,105,0.3)] -translate-y-0.5'
                    : `bg-gradient-to-br ${mood.accent} bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl border-white/70 dark:border-white/15 hover:-translate-y-0.5 card-elevation`
                }"
              >
                <div class="flex items-center justify-between gap-3">
                  <div class="w-11 h-11 rounded-2xl flex items-center justify-center ${
                    active
                      ? 'bg-white/20 text-white backdrop-blur-md'
                      : 'bg-white/75 dark:bg-zinc-800/75 border border-white/60 dark:border-white/10 shadow-sm'
                  }">
                    ${icon(mood.icon, 'w-5 h-5')}
                  </div>
                  ${
                    active
                      ? `<span class="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/20 backdrop-blur-md text-white">Dipilih</span>`
                      : ''
                  }
                </div>
                <div>
                  <p class="font-heading font-bold text-base sm:text-lg leading-snug ${
                    active ? 'text-white' : 'text-zinc-900 dark:text-zinc-100'
                  }">${escapeHtml(mood.label)}</p>
                  <p class="text-xs mt-1 leading-relaxed ${
                    active ? 'text-emerald-100' : 'text-zinc-600 dark:text-zinc-400'
                  }">${escapeHtml(mood.subtitle)}</p>
                </div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
          ${moodResults.map((d) => renderDestinationCard(d)).join('')}
        </div>
      </section>

      <!-- 4. Rekomendasi Untukmu (Smart Personalization) -->
      <section aria-labelledby="heading-personal" class="rounded-3xl bg-gradient-to-br from-emerald-50/75 via-white/70 to-amber-50/45 dark:from-emerald-950/35 dark:via-zinc-900/70 dark:to-zinc-900/80 backdrop-blur-xl border border-white/70 dark:border-white/10 p-6 sm:p-8 lg:p-10 shadow-sm">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 mb-2.5">
              ${icon('sparkles', 'w-3.5 h-3.5 text-amber-500')}
              <span>${escapeHtml(personalized.reason)}</span>
            </span>
            <h2 id="heading-personal" class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              Rekomendasi Untukmu
            </h2>
          </div>
          <a href="#/destinasi" class="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
            <span>Eksplorasi Lebih Banyak</span>
            ${icon('arrow-right', 'w-4 h-4')}
          </a>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          ${personalizedWithDist.map((d) => renderDestinationCard(d)).join('')}
        </div>
      </section>

      <!-- 5. Sorotan Pilihan (Highlights) -->
      <section class="space-y-16">
        <!-- Destinasi Terpopuler -->
        <div>
          <div class="flex items-end justify-between gap-4 mb-6">
            <div>
              <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Sorotan Pilihan</span>
              <h2 class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">Destinasi Terpopuler</h2>
            </div>
            <a href="#/destinasi" class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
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
              <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Cita Rasa Khas</span>
              <h2 class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">Kuliner Wajib Coba</h2>
            </div>
            <a href="#/kuliner" class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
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
              <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Mitra Resmi Terverifikasi</span>
              <h2 class="font-heading font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 mt-1">Paket Wisata Terlaris</h2>
            </div>
            <a href="#/biro" class="text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1">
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
