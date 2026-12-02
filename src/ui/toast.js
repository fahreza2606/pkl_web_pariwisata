import { icon } from './icons.js';
import { escapeHtml } from './helpers.js';

let container = null;

function ensureContainer() {
  if (container) return container;
  container = document.createElement('div');
  container.id = 'toast-container';
  container.className =
    'fixed bottom-5 right-5 z-[90] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none';
  document.body.appendChild(container);
  return container;
}

export function showToast(message, type = 'success', duration = 3400) {
  const host = ensureContainer();

  const styleMap = {
    success:
      'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-emerald-500/40',
    info:
      'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-emerald-500/40',
    warning:
      'bg-amber-950 dark:bg-amber-100 text-amber-50 dark:text-amber-950 border-amber-500/50',
    error:
      'bg-rose-950 dark:bg-rose-100 text-rose-50 dark:text-rose-950 border-rose-500/50',
  };

  const iconMap = {
    success: icon('check', 'w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0'),
    info: icon('info', 'w-4 h-4 text-emerald-400 dark:text-emerald-600 shrink-0'),
    warning: icon('alert-triangle', 'w-4 h-4 text-amber-400 dark:text-amber-600 shrink-0'),
    error: icon('alert-triangle', 'w-4 h-4 text-rose-400 dark:text-rose-600 shrink-0'),
  };

  const el = document.createElement('div');
  el.className = `pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl text-sm font-medium transition-all duration-300 translate-y-2 opacity-0 ${
    styleMap[type] || styleMap.info
  }`;
  el.setAttribute('role', 'status');
  el.innerHTML = `
    ${iconMap[type] || iconMap.info}
    <span class="flex-1 leading-snug">${escapeHtml(message)}</span>
    <button type="button" class="opacity-70 hover:opacity-100 p-1 cursor-pointer" aria-label="Tutup notifikasi">
      ${icon('x', 'w-4 h-4')}
    </button>
  `;

  const close = () => {
    el.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => el.remove(), 250);
  };

  el.querySelector('button')?.addEventListener('click', close);
  host.appendChild(el);

  requestAnimationFrame(() => {
    el.classList.remove('translate-y-2', 'opacity-0');
  });

  setTimeout(close, duration);
}
