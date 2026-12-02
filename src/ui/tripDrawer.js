import { icon } from './icons.js';
import { escapeHtml, formatRupiah, renderSmartImage } from './helpers.js';

function resolveWishlistGroups(wishlist, { destinations, culinary, packages }) {
  const destMap = new Map(destinations.map((d) => [d.id, d]));
  const kulMap = new Map(culinary.map((c) => [c.id, c]));
  const pkgMap = new Map(packages.map((p) => [p.id, p]));

  const groups = {
    destination: [],
    culinary: [],
    package: [],
  };

  wishlist.forEach((entry) => {
    if (entry.kind === 'destination' && destMap.has(entry.id)) {
      const d = destMap.get(entry.id);
      groups.destination.push({
        id: d.id,
        kind: 'destination',
        title: d.name,
        subtitle: `${d.region} • ${d.category}`,
        cost: d.price,
        costLabel: d.priceLabel || formatRupiah(d.price),
        image: d.images?.[0],
        cat: d.category,
      });
    } else if (entry.kind === 'culinary' && kulMap.has(entry.id)) {
      const c = kulMap.get(entry.id);
      groups.culinary.push({
        id: c.id,
        kind: 'culinary',
        title: c.name,
        subtitle: `${c.region} • ${c.type}`,
        cost: c.price,
        costLabel: c.priceRange,
        image: c.image,
        cat: c.type,
      });
    } else if (entry.kind === 'package' && pkgMap.has(entry.id)) {
      const p = pkgMap.get(entry.id);
      groups.package.push({
        id: p.id,
        kind: 'package',
        title: p.title,
        subtitle: `${p.duration} • ${p.routeSummary}`,
        cost: p.pricePerPax,
        costLabel: `${formatRupiah(p.pricePerPax)} / pax`,
        image: p.image,
        cat: 'Wisata Alam',
      });
    }
  });

  return groups;
}

export function buildWhatsappPlanShareUrl(groups, totalCost) {
  const lines = ['*Rencana Liburanku di Jawa Tengah (Jateng Explore)*', ''];

  if (groups.destination.length) {
    lines.push('*Destinasi Wisata:*');
    groups.destination.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.title} (${item.subtitle}) - HTM ${item.costLabel}`);
    });
    lines.push('');
  }

  if (groups.culinary.length) {
    lines.push('*Kuliner & Oleh-Oleh:*');
    groups.culinary.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.title} (${item.subtitle}) - ${item.costLabel}`);
    });
    lines.push('');
  }

  if (groups.package.length) {
    lines.push('*Paket Biro Perjalanan:*');
    groups.package.forEach((item, i) => {
      lines.push(`${i + 1}. ${item.title} - ${item.costLabel}`);
    });
    lines.push('');
  }

  lines.push(`*Estimasi Total Biaya:* ${formatRupiah(totalCost)}`);
  lines.push('Disusun via Portal Jateng Explore.');

  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function renderTripDrawer({ open, wishlist, datasets }) {
  if (!open) return '';

  const groups = resolveWishlistGroups(wishlist, datasets);
  const allItems = [...groups.destination, ...groups.culinary, ...groups.package];
  const totalCost = allItems.reduce((sum, item) => sum + (Number(item.cost) || 0), 0);
  const waShareUrl = buildWhatsappPlanShareUrl(groups, totalCost);

  const sections = [
    { key: 'destination', title: 'Destinasi Wisata', items: groups.destination },
    { key: 'culinary', title: 'Kuliner & Oleh-Oleh', items: groups.culinary },
    { key: 'package', title: 'Paket Biro Travel', items: groups.package },
  ].filter((s) => s.items.length > 0);

  return `
    <div
      id="trip-planner-drawer"
      class="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="Rencana Liburanku"
      data-modal-backdrop="drawer"
    >
      <div class="w-full max-w-md h-full bg-white/85 dark:bg-zinc-900/85 backdrop-blur-xl backdrop-saturate-150 border-l border-white/70 dark:border-white/15 shadow-[0_16px_48px_rgba(24,24,27,0.22)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.6)] flex flex-col animate-slideInRight transition-colors duration-300">
        <!-- Header -->
        <div class="px-5 py-4 border-b border-stone-200/70 dark:border-white/10 flex items-center justify-between bg-white/40 dark:bg-zinc-900/40 backdrop-blur-md">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-xl bg-emerald-50/90 dark:bg-emerald-950/70 border border-emerald-200/60 dark:border-emerald-800/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              ${icon('bookmark', 'w-5 h-5')}
            </span>
            <div>
              <h2 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">Rencana Liburanku</h2>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">${allItems.length} item tersimpan di perangkat ini</p>
            </div>
          </div>

          <button
            type="button"
            data-action="close-trip-drawer"
            class="w-9 h-9 rounded-xl bg-white/60 dark:bg-zinc-800/60 border border-stone-200/70 dark:border-white/10 hover:bg-stone-100/80 dark:hover:bg-zinc-700/80 text-zinc-600 dark:text-zinc-300 flex items-center justify-center cursor-pointer transition"
            aria-label="Tutup Rencana Liburanku"
          >
            ${icon('x', 'w-5 h-5')}
          </button>
        </div>

        <!-- Body -->
        <div class="flex-1 overflow-y-auto p-5 space-y-6">
          ${
            allItems.length === 0
              ? `
            <div class="py-12 text-center space-y-3">
              <div class="w-14 h-14 mx-auto rounded-2xl bg-white/60 dark:bg-zinc-800/60 border border-stone-200/70 dark:border-white/10 text-zinc-400 flex items-center justify-center">
                ${icon('heart', 'w-7 h-7')}
              </div>
              <h3 class="font-heading font-bold text-base text-zinc-900 dark:text-zinc-100">Rencana masih kosong</h3>
              <p class="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
                Klik ikon hati pada kartu destinasi, kuliner, atau paket wisata untuk menyusun estimasi biaya perjalananmu.
              </p>
              <a
                href="#/destinasi"
                data-action="close-trip-drawer"
                class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-[0_6px_18px_rgba(5,150,105,0.28)] transition"
              >
                <span>Jelajahi Destinasi</span>
                ${icon('arrow-right', 'w-3.5 h-3.5')}
              </a>
            </div>
          `
              : sections
                  .map(
                    (sec) => `
                <div>
                  <div class="flex items-center justify-between mb-2.5">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      ${sec.title} (${sec.items.length})
                    </h3>
                  </div>
                  <div class="space-y-2.5">
                    ${sec.items
                      .map(
                        (item) => `
                      <div class="flex items-center gap-3 p-2.5 rounded-2xl bg-white/60 dark:bg-zinc-800/50 backdrop-blur-md border border-white/70 dark:border-white/10 shadow-sm">
                        <div class="w-16 h-12 rounded-xl overflow-hidden shrink-0 bg-stone-200 dark:bg-zinc-700">
                          ${renderSmartImage(item.image, item.title, item.cat)}
                        </div>
                        <div class="min-w-0 flex-1">
                          <p class="font-heading font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">${escapeHtml(item.title)}</p>
                          <p class="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">${escapeHtml(item.subtitle)}</p>
                          <p class="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">${escapeHtml(item.costLabel)}</p>
                        </div>
                        <button
                          type="button"
                          data-action="remove-wishlist"
                          data-id="${escapeHtml(item.id)}"
                          data-kind="${escapeHtml(item.kind)}"
                          class="p-2 rounded-xl text-zinc-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                          aria-label="Hapus ${escapeHtml(item.title)}"
                        >
                          ${icon('trash', 'w-4 h-4')}
                        </button>
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </div>
              `
                  )
                  .join('')
          }
        </div>

        <!-- Footer Summary & Actions -->
        ${
          allItems.length > 0
            ? `
          <div class="p-5 border-t border-stone-200/70 dark:border-white/10 bg-white/55 dark:bg-zinc-900/75 backdrop-blur-xl space-y-4">
            <div class="flex items-center justify-between">
              <div>
                <span class="block text-xs text-zinc-500 dark:text-zinc-400">Estimasi Biaya HTM / Paket (1 org)</span>
                <span class="font-heading font-extrabold text-xl text-zinc-900 dark:text-zinc-100">${formatRupiah(totalCost)}</span>
              </div>
              <button
                type="button"
                data-action="clear-wishlist"
                class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition cursor-pointer"
              >
                ${icon('trash', 'w-3.5 h-3.5')}
                <span>Hapus Semua</span>
              </button>
            </div>

            <a
              href="${waShareUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-[0_8px_20px_rgba(5,150,105,0.28)] transition"
            >
              ${icon('message-circle', 'w-4 h-4')}
              <span>Bagikan Rencana via WhatsApp</span>
            </a>
          </div>
        `
            : ''
        }
      </div>
    </div>
  `;
}
