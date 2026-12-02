import { icon } from './icons.js';
import { REGIONS } from '../data/schema.js';

export function renderFooter() {
  return `
    <footer class="relative overflow-hidden mt-24 border-t border-stone-200/80 dark:border-zinc-800/70 bg-white/75 dark:bg-zinc-950/85 backdrop-blur-xl transition-colors duration-300">
      <!-- Ambient Emerald & Teal/Amber Backdrop Orbs -->
      <div class="pointer-events-none absolute -top-24 -left-20 w-80 h-80 rounded-full bg-emerald-400/20 dark:bg-emerald-500/15 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-24 right-10 w-80 h-80 rounded-full bg-amber-300/15 dark:bg-teal-500/15 blur-3xl"></div>

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div class="lg:col-span-1 space-y-3">
            <a href="#/" class="inline-flex items-center gap-2.5">
              <span class="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                ${icon('compass', 'w-5 h-5')}
              </span>
              <span class="font-heading font-extrabold text-lg text-zinc-900 dark:text-zinc-100">
                Jateng<span class="text-emerald-600 dark:text-emerald-400">Explore</span>
              </span>
            </a>
            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Portal informasi pariwisata, kuliner legendaris, dan biro perjalanan terverifikasi se-Provinsi Jawa Tengah.
            </p>
          </div>

          <div>
            <h4 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">Navigasi Portal</h4>
            <ul class="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
              <li><a href="#/" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Beranda</a></li>
              <li><a href="#/destinasi" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Direktori Destinasi</a></li>
              <li><a href="#/kuliner" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Kuliner &amp; Oleh-Oleh</a></li>
              <li><a href="#/biro" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Biro Perjalanan &amp; Paket</a></li>
              <li><a href="#/tentang" class="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Tentang Kami &amp; Kontribusi</a></li>
            </ul>
          </div>

          <div>
            <h4 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">Wilayah Populer</h4>
            <div class="flex flex-wrap gap-1.5">
              ${REGIONS.map(
                (r) => `
                <a href="#/destinasi?region=${encodeURIComponent(r.id)}" class="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-stone-200/80 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-200">
                  ${r.name}
                </a>
              `
              ).join('')}
            </div>
          </div>

          <div>
            <h4 class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-3">Fitur Pintar</h4>
            <ul class="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li class="flex items-center gap-2">
                ${icon('locate', 'w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0')}
                <span>Kalkulasi jarak Haversine real-time</span>
              </li>
              <li class="flex items-center gap-2">
                ${icon('sparkles', 'w-4 h-4 text-amber-500 shrink-0')}
                <span>Rekomendasi personal &amp; cross-linking</span>
              </li>
              <li class="flex items-center gap-2">
                ${icon('bookmark', 'w-4 h-4 text-emerald-500 shrink-0')}
                <span>Planner perjalanan &amp; bagikan ke WhatsApp</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-stone-200/80 dark:border-zinc-800/70 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <p>© ${new Date().getFullYear()} Visit Jawa Tengah / Jateng Explore. Dibangun dengan desain Clear Glass modern.</p>
          <p>Data koordinat asli Jawa Tengah • Mode Cerah &amp; Gelap tersimpan otomatis</p>
        </div>
      </div>
    </footer>
  `;
}
