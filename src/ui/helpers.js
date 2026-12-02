import { icon } from './icons.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatRupiah(amount) {
  if (amount === 0) return 'Gratis';
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Menghasilkan SVG editorial data URI sebagai placeholder gradien estetis jika gambar eksternal gagal dimuat.
 */
export function buildFallbackSvg(title = 'Jateng Explore', category = 'Jawa Tengah') {
  const paletteMap = {
    'Wisata Alam': ['#059669', '#115e59'],
    'Sejarah & Budaya': ['#b45309', '#3f3f46'],
    Edukasi: ['#0d9488', '#047857'],
    Buatan: ['#d97706', '#059669'],
    'Makanan Berat': ['#c2410c', '#78350f'],
    'Jajanan Khas': ['#d97706', '#991b1b'],
    Minuman: ['#0d9488', '#b45309'],
    'Oleh-Oleh': ['#b45309', '#be185d'],
  };
  const [c1, c2] = paletteMap[category] || ['#059669', '#18181b'];
  const safeTitle = escapeHtml(String(title).slice(0, 36));
  const safeCat = escapeHtml(String(category));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="506" viewBox="0 0 900 506">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="orb" cx="78%" cy="22%" r="42%">
        <stop offset="0%" stop-color="rgba(255,255,255,0.22)"/>
        <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
      </radialGradient>
    </defs>
    <rect width="900" height="506" fill="url(#g)"/>
    <rect width="900" height="506" fill="url(#orb)"/>
    <path d="M0 370 Q200 260 410 345 T900 300 L900 506 L0 506 Z" fill="rgba(255,255,255,0.08)"/>
    <path d="M0 420 Q270 335 550 410 T900 375 L900 506 L0 506 Z" fill="rgba(9,9,11,0.26)"/>
    <rect x="46" y="346" width="180" height="32" rx="16" fill="rgba(255,255,255,0.16)"/>
    <text x="64" y="367" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">${safeCat}</text>
    <text x="46" y="424" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800">${safeTitle}</text>
    <text x="46" y="458" fill="rgba(255,255,255,0.72)" font-family="Inter, sans-serif" font-size="16" font-weight="500">Visit Jawa Tengah • Jateng Explore</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Render tag <img> dengan lazy loading dan fallback SVG otomatis saat error.
 */
export function renderSmartImage(src, alt, category, className = 'w-full h-full object-cover') {
  const fallback = buildFallbackSvg(alt, category);
  return `<img
    src="${escapeHtml(src || fallback)}"
    alt="${escapeHtml(alt)}"
    loading="lazy"
    decoding="async"
    class="${className}"
    onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
  />`;
}

/**
 * Skeleton Loading Grid sesuai sistem kartu 16:9.
 */
export function renderSkeletonGrid(count = 6) {
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Memuat data...">
      ${Array.from({ length: count })
        .map(
          () => `
        <div class="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900/85 border border-stone-200/80 dark:border-zinc-800 shadow-sm animate-pulse">
          <div class="aspect-video bg-stone-200 dark:bg-zinc-800"></div>
          <div class="p-5 space-y-3">
            <div class="flex items-center justify-between">
              <div class="h-4 w-24 bg-stone-200 dark:bg-zinc-800 rounded-full"></div>
              <div class="h-4 w-12 bg-stone-200 dark:bg-zinc-800 rounded-full"></div>
            </div>
            <div class="h-5 w-3/4 bg-stone-200 dark:bg-zinc-800 rounded-lg"></div>
            <div class="space-y-2">
              <div class="h-3.5 w-full bg-stone-200 dark:bg-zinc-800 rounded"></div>
              <div class="h-3.5 w-5/6 bg-stone-200 dark:bg-zinc-800 rounded"></div>
            </div>
            <div class="pt-3 border-t border-stone-100 dark:border-zinc-800 flex items-center justify-between">
              <div class="h-5 w-20 bg-stone-200 dark:bg-zinc-800 rounded"></div>
              <div class="h-8 w-24 bg-stone-200 dark:bg-zinc-800 rounded-xl"></div>
            </div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

/**
 * Empty State yang informatif jika pencarian/filter tidak menemukan hasil.
 */
export function renderEmptyState({
  title = 'Tidak ada hasil ditemukan',
  description = 'Coba ubah kata kunci pencarian, perluas radius jarak, atau reset filter yang aktif.',
  actionLabel = 'Reset Semua Filter',
  actionAttr = 'data-action="reset-filters"',
}) {
  return `
    <div class="rounded-3xl border border-dashed border-stone-300/80 dark:border-white/15 bg-white/60 dark:bg-zinc-900/55 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(24,24,27,0.06)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)] p-10 text-center max-w-xl mx-auto my-8">
      <div class="w-14 h-14 mx-auto mb-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/60 border border-emerald-200/60 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
        ${icon('search', 'w-7 h-7')}
      </div>
      <h3 class="font-heading text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">${escapeHtml(title)}</h3>
      <p class="text-sm text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">${escapeHtml(description)}</p>
      <button type="button" ${actionAttr} class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition shadow-[0_8px_20px_rgba(5,150,105,0.28)] cursor-pointer">
        ${icon('sliders', 'w-4 h-4')}
        <span>${escapeHtml(actionLabel)}</span>
      </button>
    </div>
  `;
}
