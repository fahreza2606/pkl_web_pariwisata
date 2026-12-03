import { icon } from '../ui/icons.js';
import { escapeHtml } from '../ui/helpers.js';
import { REGIONS, DESTINATION_CATEGORIES, CULINARY_TYPES } from '../data/schema.js';

const PORTAL_PILLARS = [
  {
    title: 'Data Koordinat & Haversine',
    subtitle: 'Kalkulasi Jarak Client-Side',
    detail:
      'Setiap destinasi, warung kuliner, dan titik awal kota membawa koordinat lintang dan bujur asli untuk menghitung jarak garis lurus.',
    iconName: 'locate',
  },
  {
    title: 'Relasi Lintas Kategori',
    subtitle: 'Cross-Linking Sekitar Destinasi',
    detail:
      'Membuka satu halaman detail destinasi langsung menampilkan kuliner terdekat, wisata searah dalam radius 10 km, dan paket biro terkait.',
    iconName: 'map-pin',
  },
  {
    title: 'Penyimpanan Lokal Perangkat',
    subtitle: 'Wishlist, Tema, & Usulan',
    detail:
      'Preferensi mode terang/gelap, daftar rencana liburan, estimasi HTM, dan usulan tempat baru disimpan langsung di localStorage perangkat Anda.',
    iconName: 'bookmark',
  },
];

export function renderAboutPage({ datasets, state, formErrors = {} }) {
  const stats = [
    {
      label: 'Destinasi Terdata',
      target: datasets.destinations.length,
      icon: 'map-pin',
    },
    {
      label: 'Kuliner & Oleh-Oleh',
      target: datasets.culinary.length,
      icon: 'utensils',
    },
    {
      label: 'Mitra Biro Terverifikasi',
      target: datasets.agencies.length,
      icon: 'shield-check',
    },
    {
      label: 'Kabupaten / Kota',
      target: REGIONS.length,
      icon: 'compass',
    },
  ];

  const submissions = state.submissions || [];

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <!-- Visi & Narasi -->
      <section class="rounded-3xl bg-zinc-900 dark:bg-zinc-900 border border-zinc-800 text-white p-8 sm:p-12">
        <div class="max-w-3xl space-y-4">
          <h1
            data-gsap-words="true"
            data-gsap-hero="true"
            class="font-heading font-extrabold text-3xl sm:text-4xl leading-tight"
          >
            Menghubungkan Wisatawan dengan Alam, Budaya, dan Kuliner Jawa Tengah
          </h1>
          <p class="text-sm sm:text-base text-stone-200 leading-relaxed">
            Jateng Explore hadir sebagai portal direktori lintas kabupaten dan kota di Jawa Tengah. Portal ini menggabungkan data koordinat lokasi, rekomendasi personal berbasis riwayat interaksi lokal, informasi warung kuliner, dan daftar biro perjalanan berizin resmi.
          </p>
        </div>

        <!-- Animated Counters matching actual dataset counts -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-zinc-800">
          ${stats
            .map(
              (st) => `
            <div class="p-4 rounded-2xl bg-zinc-950/60 border border-zinc-800">
              <div class="flex items-center gap-2 text-emerald-300 text-xs font-semibold mb-1.5">
                ${icon(st.icon, 'w-4 h-4')}
                <span>${escapeHtml(st.label)}</span>
              </div>
              <p class="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                <span data-counter-target="${st.target}">${st.target}</span>
              </p>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Pilar Portal -->
      <section aria-labelledby="heading-pillars" class="space-y-6">
        <div>
          <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Cara Kerja Portal</span>
          <h2
            id="heading-pillars"
            data-gsap-words="true"
            class="font-heading font-extrabold text-2xl text-zinc-900 dark:text-zinc-100 mt-0.5"
          >
            Fondasi Fitur &amp; Pengolahan Data
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${PORTAL_PILLARS.map(
            (p) => `
            <div
              data-motion-card="true"
              class="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 card-elevation flex items-start gap-4"
            >
              <div class="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                ${icon(p.iconName, 'w-5 h-5')}
              </div>
              <div>
                <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">${escapeHtml(p.title)}</h3>
                <p class="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5">${escapeHtml(p.subtitle)}</p>
                <p class="text-xs text-zinc-600 dark:text-zinc-300 mt-2 leading-relaxed">${escapeHtml(p.detail)}</p>
              </div>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- Formulir Usulan Destinasi / Kuliner Baru -->
      <section aria-labelledby="heading-contribute" class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <div class="lg:col-span-3 p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800">
          <div class="mb-6">
            <span class="text-xs font-semibold text-amber-700 dark:text-amber-400">Kontribusi Komunitas</span>
            <h2
              id="heading-contribute"
              data-gsap-words="true"
              class="font-heading font-extrabold text-2xl text-zinc-900 dark:text-zinc-100 mt-0.5"
            >
              Usulkan Destinasi atau Kuliner Baru
            </h2>
            <p class="text-sm text-zinc-600 dark:text-zinc-300 mt-1">
              Punya rekomendasi destinasi atau warung lokal di Jawa Tengah? Kirimkan usulan Anda melalui formulir tervalidasi berikut.
            </p>
          </div>

          <form id="contribution-form" novalidate class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-kind" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Jenis Usulan <span class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <select
                  id="sub-kind"
                  name="kind"
                  required
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
                >
                  <option value="Destinasi Wisata">Destinasi Wisata</option>
                  <option value="Kuliner & Oleh-Oleh">Kuliner &amp; Oleh-Oleh</option>
                </select>
              </div>

              <div>
                <label for="sub-region" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Kabupaten / Kota <span class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <select
                  id="sub-region"
                  name="region"
                  required
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
                >
                  <option value="">Pilih Daerah...</option>
                  ${REGIONS.map(
                    (r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)}</option>`
                  ).join('')}
                </select>
                ${
                  formErrors.region
                    ? `<p class="text-xs text-rose-700 dark:text-rose-400 font-medium mt-1">${escapeHtml(formErrors.region)}</p>`
                    : ''
                }
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-name" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Nama Tempat / Kuliner <span class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  id="sub-name"
                  name="name"
                  type="text"
                  required
                  minlength="3"
                  placeholder="Contoh: Curug Lawe Benowo"
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
                />
                ${
                  formErrors.name
                    ? `<p class="text-xs text-rose-700 dark:text-rose-400 font-medium mt-1">${escapeHtml(formErrors.name)}</p>`
                    : ''
                }
              </div>

              <div>
                <label for="sub-category" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Kategori <span class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <select
                  id="sub-category"
                  name="category"
                  required
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100"
                >
                  ${[...DESTINATION_CATEGORIES, ...CULINARY_TYPES]
                    .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-author" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Nama Pengusul <span class="text-rose-600 dark:text-rose-400">*</span>
                </label>
                <input
                  id="sub-author"
                  name="author"
                  type="text"
                  required
                  minlength="2"
                  placeholder="Nama lengkap Anda"
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
                />
                ${
                  formErrors.author
                    ? `<p class="text-xs text-rose-700 dark:text-rose-400 font-medium mt-1">${escapeHtml(formErrors.author)}</p>`
                    : ''
                }
              </div>

              <div>
                <label for="sub-price" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                  Perkiraan HTM / Harga (Rp)
                </label>
                <input
                  id="sub-price"
                  name="price"
                  type="text"
                  placeholder="Contoh: Rp 15.000 atau Gratis"
                  class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
                />
              </div>
            </div>

            <div>
              <label for="sub-desc" class="block text-xs font-semibold text-zinc-800 dark:text-zinc-200 mb-1.5">
                Deskripsi &amp; Daya Tarik Utama <span class="text-rose-600 dark:text-rose-400">*</span>
              </label>
              <textarea
                id="sub-desc"
                name="description"
                rows="3"
                required
                minlength="15"
                placeholder="Ceritakan keunikan, alamat patokan, dan jam buka terbaik (minimal 15 karakter)..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 dark:bg-zinc-800 border border-stone-300 dark:border-zinc-700 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400"
              ></textarea>
              ${
                formErrors.description
                  ? `<p class="text-xs text-rose-700 dark:text-rose-400 font-medium mt-1">${escapeHtml(formErrors.description)}</p>`
                  : ''
              }
            </div>

            <button
              type="submit"
              class="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors"
            >
              ${icon('plus', 'w-4 h-4')}
              <span>Kirim Usulan Baru</span>
            </button>
          </form>
        </div>

        <!-- Recent Contributions List -->
        <div class="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">
              Usulan Masuk (${submissions.length})
            </h3>
            <span class="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Tersimpan Lokal</span>
          </div>

          ${
            submissions.length === 0
              ? `
            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Belum ada usulan pada sesi ini. Kirimkan formulir di samping untuk menambahkan daftar usulan tempat wisata atau kuliner baru.
            </p>
          `
              : `
            <div class="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              ${submissions
                .map(
                  (sub) => `
                <div class="p-3.5 rounded-2xl bg-stone-50 dark:bg-zinc-800/70 border border-stone-200 dark:border-zinc-700 space-y-1.5">
                  <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">${escapeHtml(sub.kind)}</span>
                    <span class="text-zinc-600 dark:text-zinc-400">${escapeHtml(sub.region)}</span>
                  </div>
                  <p class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100">${escapeHtml(sub.name)}</p>
                  <p class="text-xs text-zinc-600 dark:text-zinc-300 line-clamp-2">${escapeHtml(sub.description)}</p>
                  <p class="text-[11px] text-zinc-600 dark:text-zinc-400 pt-1">Diusulkan oleh <strong class="text-zinc-800 dark:text-zinc-200">${escapeHtml(sub.author)}</strong></p>
                </div>
              `
                )
                .join('')}
            </div>
          `
          }
        </div>
      </section>
    </div>
  `;
}

/**
 * Menjalankan animasi angka counter di halaman Tentang Portal.
 */
export function runAnimatedCounters(rootEl) {
  const counters = rootEl.querySelectorAll('[data-counter-target]');
  counters.forEach((el) => {
    const target = Number(el.dataset.counterTarget || 0);
    if (!target) {
      el.textContent = '0';
      return;
    }
    const duration = 700;
    const start = performance.now();

    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = String(target);
      }
    }

    requestAnimationFrame(tick);
  });
}
