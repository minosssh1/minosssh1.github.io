import { useEffect } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './sections/HeroSection';
import { DesignBentoSection } from './sections/DesignBentoSection';
import { SmartCloseSection } from './sections/SmartCloseSection';
import { ArchitectureBandSection } from './sections/ArchitectureBandSection';
import { ControlsSection } from './sections/ControlsSection';
import { FaqSection } from './sections/FaqSection';
import { FooterSection } from './sections/FooterSection';

function detectPerfLite(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowCores = typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 4;
  const lowMem = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
  const saveData = nav.connection?.saveData === true;
  const reduceTransparency =
    window.matchMedia?.('(prefers-reduced-transparency: reduce)').matches ?? false;
  const nonAppleDesktop = /Windows|Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent);
  return lowCores || lowMem || saveData || reduceTransparency || nonAppleDesktop;
}

export function App() {
  useEffect(() => {
    const isLite = detectPerfLite();
    if (isLite) {
      document.documentElement.classList.add('perf-lite');
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    let io: IntersectionObserver | null = null;

    if (reduced || typeof IntersectionObserver === 'undefined') {
      for (const el of reveals) el.classList.add('revealed');
    } else {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              el.classList.add('revealed');
              el.classList.remove('reveal--from-top');
            } else {
              el.classList.remove('revealed');
              if (entry.boundingClientRect.top < 0) {
                el.classList.add('reveal--from-top');
              } else {
                el.classList.remove('reveal--from-top');
              }
            }
          }
        },
        { rootMargin: '0px 0px -2% 0px', threshold: 0.01 }
      );
      for (const el of reveals) io.observe(el);
    }

    // Scroll-linked expanding band (--expand: 0 -> 1) — only updates when near viewport and changed
    const bandEl = document.getElementById('architecture');
    let raf = 0;
    let lastExpand = '';

    const updateScroll = () => {
      raf = 0;
      if (!bandEl) return;
      const vh = window.innerHeight || 1;
      const rect = bandEl.getBoundingClientRect();
      if (rect.bottom < -100 || rect.top > vh + 100) return;
      const raw = (vh * 0.96 - rect.top) / (vh * 0.72);
      const t = Math.max(0, Math.min(1, raw));
      const expand = (reduced ? 1 : t * t * (3 - 2 * t)).toFixed(3);
      if (expand !== lastExpand) {
        lastExpand = expand;
        bandEl.style.setProperty('--expand', expand);
      }
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(updateScroll);
    };

    // rAF-throttled delegated cursor tracker for monochrome micro-dot + bloom sheen buttons
    let ptrRaf = 0;
    let pendingBtn: HTMLElement | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const flushPointer = () => {
      ptrRaf = 0;
      if (!pendingBtn) return;
      const rect = pendingBtn.getBoundingClientRect();
      pendingBtn.style.setProperty('--mx', `${(pendingX - rect.left).toFixed(1)}px`);
      pendingBtn.style.setProperty('--my', `${(pendingY - rect.top).toFixed(1)}px`);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || e.pointerType === 'touch') return;
      const btn = (e.target as HTMLElement | null)?.closest?.('[data-sheen-btn]') as HTMLElement | null;
      if (!btn) return;
      pendingBtn = btn;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('pointermove', onPointerMove);
      io?.disconnect();
    };
  }, []);

  return (
    <div className="page-shell">
      <TopNav />
      <main>
        <HeroSection />
        <DesignBentoSection />
        <SmartCloseSection />
        <ArchitectureBandSection />
        <ControlsSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
