import { icon } from '../ui/icons.js';
import { escapeHtml } from '../ui/helpers.js';
import { REGIONS, DESTINATION_CATEGORIES, CULINARY_TYPES } from '../data/schema.js';

const TEAM_MEMBERS = [
  {
    name: 'Arga Prasetya',
    role: 'Principal Full-Stack Developer',
    focus: 'Arsitektur Web, Geolocation & Performa Portal',
    initials: 'AP',
    color: 'bg-emerald-600',
  },
  {
    name: 'Kirana Dewi',
    role: 'Lead UI/UX Designer',
    focus: 'Design System Editorial & Aksesibilitas Mobile-First',
    initials: 'KD',
    color: 'bg-amber-500',
  },
  {
    name: 'Bramantyo Adi',
    role: 'Tourism Product Architect',
    focus: 'Kurasi Destinasi, Kuliner Legendaris & Kemitraan Biro',
    initials: 'BA',
    color: 'bg-teal-600',
  },
];

export function renderAboutPage({ datasets, state, formErrors = {} }) {
  const stats = [
    {
      label: 'Destinasi Terkurasi',
      target: datasets.destinations.length,
      suffix: '+',
      icon: 'map-pin',
    },
    {
      label: 'Kuliner & Oleh-Oleh',
      target: datasets.culinary.length,
      suffix: '+',
      icon: 'utensils',
    },
    {
      label: 'Mitra Biro Terverifikasi',
      target: datasets.agencies.length,
      suffix: '',
      icon: 'shield-check',
    },
    {
      label: 'Kabupaten / Kota Terjangkau',
      target: REGIONS.length,
      suffix: '',
      icon: 'compass',
    },
  ];

  const submissions = state.submissions || [];

  return `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <!-- Visi & Narasi -->
      <section class="rounded-3xl bg-gradient-to-br from-emerald-700 via-teal-800 to-zinc-900 text-white p-8 sm:p-12 shadow-xl">
        <div class="max-w-3xl space-y-4">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
            ${icon('compass', 'w-3.5 h-3.5 text-amber-300')}
            <span>Tentang Visit Jawa Tengah / Jateng Explore</span>
          </span>
          <h1 class="font-heading font-extrabold text-3xl sm:text-4xl leading-tight">
            Menghubungkan Wisatawan dengan Kekayaan Alam, Budaya, &amp; Kuliner Jawa Tengah
          </h1>
          <p class="text-sm sm:text-base text-emerald-100 leading-relaxed">
            Jateng Explore hadir sebagai portal pariwisata terpadu lintas kabupaten/kota di Provinsi Jawa Tengah. Kami merancang pengalaman eksplorasi berbasis data koordinat nyata, rekomendasi personal, serta keterhubungan langsung antara destinasi wisata, warung kuliner legendaris, dan biro perjalanan lokal yang berizin resmi.
          </p>
        </div>

        <!-- Animated Counters -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8 pt-8 border-t border-white/15">
          ${stats
            .map(
              (st) => `
            <div class="p-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
              <div class="flex items-center gap-2 text-emerald-200 text-xs font-semibold mb-1.5">
                ${icon(st.icon, 'w-4 h-4 text-amber-300')}
                <span>${escapeHtml(st.label)}</span>
              </div>
              <p class="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                <span data-counter-target="${st.target}">0</span>${st.suffix}
              </p>
            </div>
          `
            )
            .join('')}
        </div>
      </section>

      <!-- Profil Tim Pengembang -->
      <section aria-labelledby="heading-team" class="space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Di Balik Portal</span>
          <h2 id="heading-team" class="font-heading font-extrabold text-2xl text-zinc-900 dark:text-zinc-100 mt-0.5">
            Tim Pengembang &amp; Kurator Produk
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${TEAM_MEMBERS.map(
            (m) => `
            <div class="p-6 rounded-2xl bg-white dark:bg-zinc-900/85 border border-stone-200/80 dark:border-zinc-800 card-elevation hover:-translate-y-1 transition-all duration-300 flex items-start gap-4">
              <div class="w-12 h-12 rounded-2xl ${m.color} text-white font-heading font-bold text-base flex items-center justify-center shrink-0 shadow-sm">
                ${m.initials}
              </div>
              <div>
                <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">${escapeHtml(m.name)}</h3>
                <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">${escapeHtml(m.role)}</p>
                <p class="text-xs text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">${escapeHtml(m.focus)}</p>
              </div>
            </div>
          `
          ).join('')}
        </div>
      </section>

      <!-- Formulir Clear Glass Usulan Destinasi / Kuliner Baru -->
      <section aria-labelledby="heading-contribute" class="relative grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        <!-- Ambient Emerald & Teal/Amber Glow Orbs behind Contribution Form -->
        <div class="pointer-events-none -z-10 -top-8 left-4 absolute w-72 h-72 rounded-full bg-emerald-400/20 dark:bg-emerald-500/20 blur-3xl"></div>
        <div class="pointer-events-none -z-10 -bottom-8 left-1/3 absolute w-72 h-72 rounded-full bg-teal-300/15 dark:bg-amber-300/15 blur-3xl"></div>

        <div class="lg:col-span-3 p-6 sm:p-8 rounded-3xl bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_8px_32px_rgba(24,24,27,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] transition-colors duration-300">
          <div class="mb-6">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Kontribusi Komunitas</span>
            <h2 id="heading-contribute" class="font-heading font-extrabold text-2xl text-zinc-900 dark:text-zinc-100 mt-0.5">
              Usulkan Destinasi atau Kuliner Baru
            </h2>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Punya rekomendasi hidden gem atau warung legendaris di Jawa Tengah? Kirimkan usulanmu melalui formulir tervalidasi berikut.
            </p>
          </div>

          <form id="contribution-form" novalidate class="space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-kind" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Jenis Usulan <span class="text-rose-500">*</span>
                </label>
                <select
                  id="sub-kind"
                  name="kind"
                  required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                >
                  <option value="Destinasi Wisata">Destinasi Wisata</option>
                  <option value="Kuliner & Oleh-Oleh">Kuliner &amp; Oleh-Oleh</option>
                </select>
              </div>

              <div>
                <label for="sub-region" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Kabupaten / Kota <span class="text-rose-500">*</span>
                </label>
                <select
                  id="sub-region"
                  name="region"
                  required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                >
                  <option value="">-- Pilih Daerah --</option>
                  ${REGIONS.map(
                    (r) => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)}</option>`
                  ).join('')}
                </select>
                ${
                  formErrors.region
                    ? `<p class="text-xs text-rose-500 mt-1">${escapeHtml(formErrors.region)}</p>`
                    : ''
                }
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-name" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Nama Tempat / Kuliner <span class="text-rose-500">*</span>
                </label>
                <input
                  id="sub-name"
                  name="name"
                  type="text"
                  required
                  minlength="3"
                  placeholder="Contoh: Curug Lawe Benowo"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                />
                ${
                  formErrors.name
                    ? `<p class="text-xs text-rose-500 mt-1">${escapeHtml(formErrors.name)}</p>`
                    : ''
                }
              </div>

              <div>
                <label for="sub-category" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Kategori <span class="text-rose-500">*</span>
                </label>
                <select
                  id="sub-category"
                  name="category"
                  required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                >
                  ${[...DESTINATION_CATEGORIES, ...CULINARY_TYPES]
                    .map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`)
                    .join('')}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="sub-author" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Nama Pengusul <span class="text-rose-500">*</span>
                </label>
                <input
                  id="sub-author"
                  name="author"
                  type="text"
                  required
                  minlength="2"
                  placeholder="Nama lengkap Anda"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                />
                ${
                  formErrors.author
                    ? `<p class="text-xs text-rose-500 mt-1">${escapeHtml(formErrors.author)}</p>`
                    : ''
                }
              </div>

              <div>
                <label for="sub-price" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Perkiraan HTM / Harga (Rp)
                </label>
                <input
                  id="sub-price"
                  name="price"
                  type="text"
                  placeholder="Contoh: Rp 15.000 atau Gratis"
                  class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                />
              </div>
            </div>

            <div>
              <label for="sub-desc" class="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                Deskripsi &amp; Daya Tarik Utama <span class="text-rose-500">*</span>
              </label>
              <textarea
                id="sub-desc"
                name="description"
                rows="3"
                required
                minlength="15"
                placeholder="Ceritakan keunikan, alamat patokan, dan jam buka terbaik (minimal 15 karakter)..."
                class="w-full px-3.5 py-2.5 rounded-xl bg-white/50 dark:bg-zinc-800/50 border border-stone-200/70 dark:border-zinc-700/60 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-500 dark:placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
              ></textarea>
              ${
                formErrors.description
                  ? `<p class="text-xs text-rose-500 mt-1">${escapeHtml(formErrors.description)}</p>`
                  : ''
              }
            </div>

            <button
              type="submit"
              class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition cursor-pointer"
            >
              ${icon('plus', 'w-4 h-4')}
              <span>Kirim Usulan Baru</span>
            </button>
          </form>
        </div>

        <!-- Recent Contributions List (Clear Glass) -->
        <div class="lg:col-span-2 p-6 rounded-3xl bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl backdrop-saturate-150 border border-white/70 dark:border-white/15 shadow-[0_8px_32px_rgba(24,24,27,0.08)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.4)] space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">
              Usulan Masuk (${submissions.length})
            </h3>
            <span class="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">Tersimpan Lokal</span>
          </div>

          ${
            submissions.length === 0
              ? `
            <p class="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Belum ada usulan yang dikirim pada sesi ini. Jadilah kontributor pertama untuk memperkaya peta wisata Jawa Tengah!
            </p>
          `
              : `
            <div class="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              ${submissions
                .map(
                  (sub) => `
                <div class="p-3.5 rounded-2xl bg-white/70 dark:bg-zinc-800/60 backdrop-blur-md border border-white/70 dark:border-white/10 space-y-1.5">
                  <div class="flex items-center justify-between gap-2 text-[11px]">
                    <span class="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold">${escapeHtml(sub.kind)}</span>
                    <span class="text-zinc-400">${escapeHtml(sub.region)}</span>
                  </div>
                  <p class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100">${escapeHtml(sub.name)}</p>
                  <p class="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">${escapeHtml(sub.description)}</p>
                  <p class="text-[11px] text-zinc-400 pt-1">Diusulkan oleh <strong class="text-zinc-600 dark:text-zinc-300">${escapeHtml(sub.author)}</strong></p>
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
 * Menjalankan animasi angka counter di halaman Tentang Kami.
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
