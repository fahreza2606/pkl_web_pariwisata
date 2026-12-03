// Muat Lenis, GSAP + ScrollTrigger, dan Motion secara dinamis agar tidak memblokir render awal (R-40)
// dan tetap aman bila dijalankan di lingkungan tanpa jaringan/DOM.

let libsPromise = null;
let lenisInstance = null;
let tickerBound = false;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

async function loadMotionLibraries() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }
  if (libsPromise) return libsPromise;

  libsPromise = Promise.all([
    import('https://cdn.jsdelivr.net/npm/lenis@1.1.20/+esm'),
    import('https://cdn.jsdelivr.net/npm/gsap@3.12.7/+esm'),
    import('https://cdn.jsdelivr.net/npm/gsap@3.12.7/ScrollTrigger/+esm'),
    import('https://cdn.jsdelivr.net/npm/motion@11.15.0/+esm'),
  ])
    .then(([lenisMod, gsapMod, stMod, motionMod]) => {
      const Lenis = lenisMod.default || lenisMod;
      const gsap = gsapMod.gsap || gsapMod.default || gsapMod;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default || stMod;
      if (gsap && ScrollTrigger && typeof gsap.registerPlugin === 'function') {
        gsap.registerPlugin(ScrollTrigger);
      }
      return {
        Lenis,
        gsap,
        ScrollTrigger,
        animate: motionMod.animate,
        inView: motionMod.inView,
      };
    })
    .catch((err) => {
      console.warn('Motion libraries fallback active:', err?.message || err);
      return null;
    });

  return libsPromise;
}

export async function initSmoothScroll() {
  if (prefersReducedMotion()) return null;
  const libs = await loadMotionLibraries();
  if (!libs || !libs.Lenis) return null;

  if (!lenisInstance) {
    lenisInstance = new libs.Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    if (libs.ScrollTrigger) {
      lenisInstance.on('scroll', libs.ScrollTrigger.update);
    }

    if (libs.gsap && !tickerBound) {
      tickerBound = true;
      libs.gsap.ticker.add((time) => {
        lenisInstance?.raf(time * 1000);
      });
      libs.gsap.ticker.lagSmoothing(0);
    }
  }

  return lenisInstance;
}

export function pauseSmoothScroll() {
  lenisInstance?.stop?.();
}

export function resumeSmoothScroll() {
  lenisInstance?.start?.();
}

export function smoothScrollToTop() {
  if (lenisInstance && !prefersReducedMotion()) {
    lenisInstance.scrollTo(0, { immediate: false });
  } else if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

/**
 * Memecah node teks di dalam heading [data-gsap-words] menjadi span kata terstruktur
 * tanpa merusak tag HTML anak (mis. span warna aksen).
 */
function splitHeadingIntoWords(el) {
  if (el.dataset.wordsSplit === '1') {
    return Array.from(el.querySelectorAll('.gsap-word'));
  }

  const walkAndSplit = (node) => {
    const children = Array.from(node.childNodes);
    children.forEach((child) => {
      if (child.nodeType === 3) {
        const text = child.textContent || '';
        const tokens = text.split(/(\s+)/);
        if (tokens.length <= 1 && !text.trim()) return;

        const frag = document.createDocumentFragment();
        tokens.forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) {
            frag.appendChild(document.createTextNode(tok));
          } else {
            const clip = document.createElement('span');
            clip.className = 'inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]';
            const word = document.createElement('span');
            word.className = 'gsap-word inline-block will-change-transform';
            word.textContent = tok;
            clip.appendChild(word);
            frag.appendChild(clip);
          }
        });
        node.replaceChild(frag, child);
      } else if (child.nodeType === 1) {
        walkAndSplit(child);
      }
    });
  };

  walkAndSplit(el);
  el.dataset.wordsSplit = '1';
  return Array.from(el.querySelectorAll('.gsap-word'));
}

function setupWordScrollTriggers(root, libs) {
  const { gsap, ScrollTrigger } = libs;
  if (!gsap || !ScrollTrigger) return;

  // Bersihkan trigger lama sebelum memasang ulang setelah render halaman
  ScrollTrigger.getAll().forEach((st) => st.kill());

  const headings = root.querySelectorAll('[data-gsap-words]');
  headings.forEach((heading) => {
    const words = splitHeadingIntoWords(heading);
    if (!words.length) return;

    const isHero = heading.dataset.gsapHero === 'true';
    if (isHero) {
      gsap.fromTo(
        words,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
      return;
    }

    gsap.fromTo(
      words,
      { yPercent: 105, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.58,
        stagger: 0.04,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: heading,
          start: 'top 88%',
          once: true,
        },
      }
    );
  });

  ScrollTrigger.refresh();
}

function setupCardMotion(root, libs) {
  const { animate, inView } = libs;
  if (!animate || !inView) return;

  const cards = Array.from(root.querySelectorAll('[data-motion-card]'));
  const canHover =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover)').matches;

  cards.forEach((card, idx) => {
    if (!card.dataset.motionBound) {
      card.dataset.motionBound = '1';
      card.style.opacity = '0';
      card.style.transform = 'translateY(18px)';

      inView(
        card,
        (entry) => {
          const target = entry.target;
          if (target.dataset.motionEntered === '1') return;
          target.dataset.motionEntered = '1';

          animate(
            target,
            { opacity: [0, 1], y: [18, 0] },
            {
              duration: 0.44,
              delay: Math.min((idx % 6) * 0.045, 0.22),
              ease: [0.16, 1, 0.3, 1],
            }
          );
        },
        { amount: 0.08 }
      );

      if (canHover) {
        card.addEventListener('pointerenter', () => {
          animate(
            card,
            { y: -5, scale: 1.01 },
            { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
          );
        });
        card.addEventListener('pointerleave', () => {
          animate(
            card,
            { y: 0, scale: 1 },
            { duration: 0.26, ease: [0.16, 1, 0.3, 1] }
          );
        });
      }
    }
  });
}

let activeMotionCleanups = [];

export async function refreshPageMotion(root, { skipReveal = false } = {}) {
  if (!root || typeof window === 'undefined') return;

  activeMotionCleanups.forEach((fn) => fn?.());
  activeMotionCleanups = [];

  if (prefersReducedMotion() || skipReveal) {
    root.querySelectorAll('[data-motion-card]').forEach((card) => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
    return;
  }

  const libs = await loadMotionLibraries();
  if (!libs) {
    root.querySelectorAll('[data-motion-card]').forEach((card) => {
      card.style.opacity = '1';
      card.style.transform = 'none';
    });
    return;
  }

  await initSmoothScroll();
  setupWordScrollTriggers(root, libs);
  setupCardMotion(root, libs);
}
