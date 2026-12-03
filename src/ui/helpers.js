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
    'Wisata Alam': ['#047857', '#115e59'],
    'Sejarah & Budaya': ['#b45309', '#3f3f46'],
    Edukasi: ['#0f766e', '#047857'],
    Buatan: ['#b45309', '#047857'],
    'Makanan Berat': ['#c2410c', '#78350f'],
    'Jajanan Khas': ['#d97706', '#991b1b'],
    Minuman: ['#0f766e', '#b45309'],
    'Oleh-Oleh': ['#b45309', '#be185d'],
  };
  const [c1, c2] = paletteMap[category] || ['#047857', '#18181b'];
  const safeTitle = escapeHtml(String(title).slice(0, 36));
  const safeCat = escapeHtml(String(category));

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="506" viewBox="0 0 900 506">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="900" height="506" fill="url(#g)"/>
    <path d="M0 370 Q200 260 410 345 T900 300 L900 506 L0 506 Z" fill="rgba(255,255,255,0.08)"/>
    <path d="M0 420 Q270 335 550 410 T900 375 L900 506 L0 506 Z" fill="rgba(9,9,11,0.28)"/>
    <rect x="46" y="346" width="180" height="32" rx="8" fill="rgba(255,255,255,0.18)"/>
    <text x="64" y="367" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700">${safeCat}</text>
    <text x="46" y="424" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="34" font-weight="800">${safeTitle}</text>
    <text x="46" y="458" fill="rgba(255,255,255,0.8)" font-family="Inter, sans-serif" font-size="16" font-weight="500">Visit Jawa Tengah: Jateng Explore</text>
  </svg>`;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/**
 * Render tag <img> berdimensi eksplisit (R-40) dengan dukungan eager + fetchpriority untuk gambar Hero
 * dan fallback SVG otomatis saat error.
 */
export function renderSmartImage(
  src,
  alt,
  category,
  className = 'w-full h-full object-cover',
  { eager = false, fetchPriority = '', width = 900, height = 506 } = {}
) {
  const fallback = buildFallbackSvg(alt, category);
  const loadingAttr = eager ? 'eager' : 'lazy';
  const priorityAttr = fetchPriority ? `fetchpriority="${escapeHtml(fetchPriority)}"` : '';
  return `<img
    src="${escapeHtml(src || fallback)}"
    alt="${escapeHtml(alt)}"
    width="${width}"
    height="${height}"
    loading="${loadingAttr}"
    ${priorityAttr}
    decoding="async"
    class="${className}"
    onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
  />`;
}

export function renderSkeletonGrid(count = 6) {
  return `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-busy="true" aria-label="Memuat daftar destinasi">
      ${Array.from({ length: count })
        .map(
          () => `
        <div class="rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 animate-pulse">
          <div class="aspect-video bg-stone-200 dark:bg-zinc-800"></div>
          <div class="p-5 space-y-3">
            <div class="flex items-center justify-between">
              <div class="h-4 w-24 bg-stone-200 dark:bg-zinc-800 rounded"></div>
              <div class="h-4 w-12 bg-stone-200 dark:bg-zinc-800 rounded"></div>
            </div>
            <div class="h-5 w-3/4 bg-stone-200 dark:bg-zinc-800 rounded"></div>
            <div class="space-y-2">
              <div class="h-3.5 w-full bg-stone-200 dark:bg-zinc-800 rounded"></div>
              <div class="h-3.5 w-5/6 bg-stone-200 dark:bg-zinc-800 rounded"></div>
            </div>
            <div class="pt-3 border-t border-stone-100 dark:border-zinc-800 flex items-center justify-between">
              <div class="h-5 w-20 bg-stone-200 dark:bg-zinc-800 rounded"></div>
              <div class="h-10 w-24 bg-stone-200 dark:bg-zinc-800 rounded-xl"></div>
            </div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>
  `;
}

export function renderEmptyState({
  title = 'Tidak ada hasil yang cocok',
  description = 'Filter atau kata kunci yang Anda pilih belum menemukan lokasi terkait. Atur ulang filter untuk melihat seluruh daftar.',
  actionLabel = 'Reset Semua Filter',
  actionAttr = 'data-action="reset-filters"',
}) {
  return `
    <div class="rounded-2xl border border-dashed border-stone-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-10 text-center max-w-xl mx-auto my-8">
      <div class="w-12 h-12 mx-auto mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
        ${icon('search', 'w-6 h-6')}
      </div>
      <h3 class="font-heading text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">${escapeHtml(title)}</h3>
      <p class="text-sm text-zinc-600 dark:text-zinc-300 mb-6 leading-relaxed">${escapeHtml(description)}</p>
      <button type="button" ${actionAttr} class="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors">
        ${icon('sliders', 'w-4 h-4')}
        <span>${escapeHtml(actionLabel)}</span>
      </button>
    </div>
  `;
}
