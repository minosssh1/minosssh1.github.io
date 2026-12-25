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
  const nonAppleDesktop =
    /Windows|Linux/i.test(navigator.userAgent) && !/Android/i.test(navigator.userAgent);
  return lowCores || lowMem || saveData || reduceTransparency || nonAppleDesktop;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

interface RevealItem {
  el: HTMLElement;
  cur: number;
  target: number;
  dir: number;
  delayBias: number;
  lastOp: number;
  lastY: number;
}

export function App() {
  useEffect(() => {
    const isLite = detectPerfLite();
    if (isLite) {
      document.documentElement.classList.add('perf-lite');
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const bandEl = document.getElementById('architecture');

    if (reduced) {
      for (const el of nodes) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
      bandEl?.style.setProperty('--expand', '1');
      return;
    }

    const items: RevealItem[] = nodes.map((el) => {
      let delayBias = 0;
      if (el.classList.contains('reveal-d1')) delayBias = 0.04;
      else if (el.classList.contains('reveal-d2')) delayBias = 0.08;
      else if (el.classList.contains('reveal-d3')) delayBias = 0.12;
      return {
        el,
        cur: 0,
        target: 0,
        dir: 1,
        delayBias,
        lastOp: -1,
        lastY: 999,
      };
    });

    let bandCur = 0;
    let bandTarget = 0;
    let lastBandStr = '';
    let raf = 0;
    let lastTime = 0;

    const applyReveal = (item: RevealItem, value: number) => {
      const e = value * value * (3 - 2 * value);
      const y = (1 - e) * (item.dir > 0 ? 32 : -26);
      const sc = 0.988 + 0.012 * e;

      if (Math.abs(e - item.lastOp) > 0.0005 || Math.abs(y - item.lastY) > 0.05) {
        item.lastOp = e;
        item.lastY = y;
        item.el.style.opacity = e.toFixed(3);
        item.el.style.transform =
          e > 0.999
            ? 'translate3d(0,0,0)'
            : `translate3d(0,${y.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
      }
    };

    const readTargets = () => {
      const vh = window.innerHeight || 1;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const rect = item.el.getBoundingClientRect();

        let enterP = clamp01((vh * (1.03 - item.delayBias) - rect.top) / (vh * 0.30));
        if (rect.bottom <= vh + 24 && rect.top < vh * 0.88) {
          enterP = Math.max(enterP, clamp01((vh * 1.05 - rect.top) / (vh * 0.22)));
        }
        const exitP = clamp01((rect.bottom + vh * 0.06) / (vh * 0.26));

        item.target = Math.min(enterP, exitP);
        item.dir = rect.bottom < vh * 0.26 ? -1 : 1;
      }

      if (bandEl) {
        const rect = bandEl.getBoundingClientRect();
        const raw = (vh * 0.96 - rect.top) / (vh * 0.72);
        const t = clamp01(raw);
        bandTarget = t * t * (3 - 2 * t);
      }
    };

    const step = (now: number) => {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001)) : 0.016;
      lastTime = now;
      const alpha = 1 - Math.exp(-11 * dt);

      // READ phase
      readTargets();

      // WRITE phase
      let needsMore = false;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const diff = item.target - item.cur;
        if (Math.abs(diff) < 0.002) {
          item.cur = item.target;
        } else {
          item.cur += diff * alpha;
          needsMore = true;
        }
        applyReveal(item, item.cur);
      }

      if (bandEl) {
        const bDiff = bandTarget - bandCur;
        if (Math.abs(bDiff) < 0.002) {
          bandCur = bandTarget;
        } else {
          bandCur += bDiff * alpha;
          needsMore = true;
        }
        const bandStr = bandCur.toFixed(3);
        if (bandStr !== lastBandStr) {
          lastBandStr = bandStr;
          bandEl.style.setProperty('--expand', bandStr);
        }
      }

      if (needsMore) {
        raf = requestAnimationFrame(step);
      } else {
        raf = 0;
        lastTime = 0;
      }
    };

    const kick = () => {
      if (!raf) {
        raf = requestAnimationFrame(step);
      }
    };

    // Initial synchronous snap (zero flash on above-the-fold Hero elements)
    readTargets();
    for (let i = 0; i < items.length; i++) {
      items[i].cur = items[i].target;
      applyReveal(items[i], items[i].cur);
    }
    if (bandEl) {
      bandCur = bandTarget;
      lastBandStr = bandCur.toFixed(3);
      bandEl.style.setProperty('--expand', lastBandStr);
    }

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
      if (e.pointerType === 'touch') return;
      const btn = (e.target as HTMLElement | null)?.closest?.('[data-sheen-btn]') as HTMLElement | null;
      if (!btn) return;
      pendingBtn = btn;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
    };

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      document.removeEventListener('pointermove', onPointerMove);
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
