import { icon } from './icons.js';
import { REGIONS } from '../data/schema.js';

export function renderFooter() {
  return `
    <footer class="mt-24 border-t border-stone-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div class="md:col-span-4 space-y-3">
            <a href="#/" class="inline-flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                ${icon('compass', 'w-5 h-5')}
              </span>
              <span class="font-heading font-extrabold text-lg text-zinc-900 dark:text-zinc-100">
                Jateng<span class="text-emerald-700 dark:text-emerald-400">Explore</span>
              </span>
            </a>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              Portal direktori destinasi wisata, kuliner khas, dan biro perjalanan lokal berizin resmi di Provinsi Jawa Tengah.
            </p>
            <ul class="pt-2 space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
              <li class="flex items-center gap-2">
                ${icon('locate', 'w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0')}
                <span>Kalkulasi jarak koordinat Haversine real-time</span>
              </li>
              <li class="flex items-center gap-2">
                ${icon('bookmark', 'w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0')}
                <span>Penyusunan rencana liburan dan bagikan ke WhatsApp</span>
              </li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <h3 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">Navigasi Portal</h3>
            <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><a href="#/" class="inline-block py-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Beranda</a></li>
              <li><a href="#/destinasi" class="inline-block py-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Direktori Destinasi</a></li>
              <li><a href="#/kuliner" class="inline-block py-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Kuliner &amp; Oleh-Oleh</a></li>
              <li><a href="#/biro" class="inline-block py-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Biro Perjalanan &amp; Paket</a></li>
              <li><a href="#/tentang" class="inline-block py-1 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors">Tentang &amp; Kontribusi</a></li>
            </ul>
          </div>

          <div class="md:col-span-5">
            <h3 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">Akses Cepat Kabupaten / Kota</h3>
            <div class="flex flex-wrap gap-2">
              ${REGIONS.map(
                (r) => `
                <a
                  href="#/destinasi?region=${encodeURIComponent(r.id)}"
                  class="inline-flex items-center min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium bg-stone-100 dark:bg-zinc-900 border border-stone-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors duration-200"
                >
                  ${r.name}
                </a>
              `
              ).join('')}
            </div>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-stone-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-400">
          <p>© ${new Date().getFullYear()} Visit Jawa Tengah: Jateng Explore.</p>
          <p>Data koordinat Jawa Tengah, preferensi tema tersimpan lokal.</p>
        </div>
      </div>
    </footer>
  `;
}
