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

function getDocumentTop(el: HTMLElement): number {
  let y = 0;
  let node: HTMLElement | null = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return y;
}

interface RevealItem {
  el: HTMLElement;
  docTop: number;
  height: number;
  isSticky: boolean;
  stickyTop: number;
  parentTop: number;
  parentBottom: number;
  cur: number;
  target: number;
  dir: number;
  delayBias: number;
  lastOp: number;
  lastY: number;
  willChangeActive: boolean;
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
        docTop: 0,
        height: 0,
        isSticky: false,
        stickyTop: 0,
        parentTop: 0,
        parentBottom: 0,
        cur: 0,
        target: 0,
        dir: 1,
        delayBias,
        lastOp: -1,
        lastY: 999,
        willChangeActive: false,
      };
    });

    let vh = window.innerHeight || 1;
    let bandTop = 0;
    let bandHeight = 0;
    let bandCur = 0;
    let bandTarget = 0;
    let bandWillChangeActive = false;
    let lastBandStr = '';

    let raf = 0;
    let measureRaf = 0;
    let lastTime = 0;
    let isScrolling = false;
    let scrollEndTimer = 0;

    const measureLayout = () => {
      vh = window.innerHeight || 1;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const cs = getComputedStyle(item.el);
        const parent = item.el.parentElement;
        if (cs.position === 'sticky' && parent) {
          item.isSticky = true;
          item.stickyTop = parseFloat(cs.top) || 0;
          item.parentTop = getDocumentTop(parent);
          item.parentBottom = item.parentTop + parent.offsetHeight;
          item.docTop = item.parentTop;
        } else {
          item.isSticky = false;
          item.stickyTop = 0;
          item.parentTop = 0;
          item.parentBottom = 0;
          item.docTop = getDocumentTop(item.el);
        }
        item.height = item.el.offsetHeight;
      }
      if (bandEl) {
        bandTop = getDocumentTop(bandEl);
        bandHeight = bandEl.offsetHeight;
      }
    };

    const setWillChange = (el: HTMLElement, active: boolean) => {
      el.style.willChange = active ? 'transform, opacity' : '';
    };

    const applyReveal = (item: RevealItem, value: number) => {
      const e = value * value * (3 - 2 * value);
      const y = (1 - e) * (item.dir > 0 ? 32 : -26);
      const sc = 0.988 + 0.012 * e;

      const shouldPromote = value > 0.001 && value < 0.999;
      if (shouldPromote !== item.willChangeActive) {
        item.willChangeActive = shouldPromote;
        setWillChange(item.el, shouldPromote);
      }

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

    // Pure arithmetic — zero getBoundingClientRect() during scroll
    const readTargets = () => {
      const scrollY = window.scrollY;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        let top = item.docTop - scrollY;
        if (item.isSticky) {
          const maxStickyTop = item.parentBottom - scrollY - item.height;
          top = Math.min(Math.max(item.stickyTop, top), maxStickyTop);
        }
        const bottom = top + item.height;

        let enterP = clamp01((vh * (1.03 - item.delayBias) - top) / (vh * 0.30));
        if (bottom <= vh + 24 && top < vh * 0.88) {
          enterP = Math.max(enterP, clamp01((vh * 1.05 - top) / (vh * 0.22)));
        }
        const exitP = clamp01((bottom + vh * 0.06) / (vh * 0.26));

        item.target = Math.min(enterP, exitP);
        item.dir = bottom < vh * 0.26 ? -1 : 1;
      }

      if (bandEl && bandHeight > 0) {
        const top = bandTop - scrollY;
        const raw = (vh * 0.96 - top) / (vh * 0.72);
        const t = clamp01(raw);
        bandTarget = t * t * (3 - 2 * t);
      }
    };

    const step = (now: number) => {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001)) : 0.016;
      lastTime = now;
      const alpha = 1 - Math.exp(-12 * dt);

      // Pure arithmetic READ phase
      readTargets();

      // WRITE phase
      let needsMore = false;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const diff = item.target - item.cur;
        if (Math.abs(diff) < 0.0015) {
          item.cur = item.target;
        } else {
          item.cur += diff * alpha;
          needsMore = true;
        }
        applyReveal(item, item.cur);
      }

      if (bandEl) {
        const bDiff = bandTarget - bandCur;
        if (Math.abs(bDiff) < 0.0015) {
          bandCur = bandTarget;
        } else {
          bandCur += bDiff * alpha;
          needsMore = true;
        }
        const bandPromote = bandCur > 0.001 && bandCur < 0.999;
        if (bandPromote !== bandWillChangeActive) {
          bandWillChangeActive = bandPromote;
          setWillChange(bandEl, bandPromote);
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

    const scheduleMeasure = () => {
      if (!measureRaf) {
        measureRaf = requestAnimationFrame(() => {
          measureRaf = 0;
          measureLayout();
          kick();
        });
      }
    };

    const onScroll = () => {
      isScrolling = true;
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(() => {
        isScrolling = false;
        scrollEndTimer = 0;
      }, 120);
      kick();
    };

    // Initial synchronous measure + snap (zero flash on above-the-fold Hero elements)
    measureLayout();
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

    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) scheduleMeasure();
    });

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleMeasure) : null;
    ro?.observe(document.body);

    // Single rAF-throttled delegated cursor tracker for sheen buttons & optical glass edges
    let ptrRaf = 0;
    let pendingBtn: HTMLElement | null = null;
    let pendingEdge: HTMLElement | null = null;
    let pendingX = 0;
    let pendingY = 0;

    const flushPointer = () => {
      ptrRaf = 0;
      if (isScrolling) return;
      if (pendingBtn) {
        const rect = pendingBtn.getBoundingClientRect();
        pendingBtn.style.setProperty('--mx', `${(pendingX - rect.left).toFixed(1)}px`);
        pendingBtn.style.setProperty('--my', `${(pendingY - rect.top).toFixed(1)}px`);
      }
      if (pendingEdge) {
        const er = pendingEdge.getBoundingClientRect();
        pendingEdge.style.setProperty('--wx', `${(pendingX - er.left).toFixed(1)}px`);
        pendingEdge.style.setProperty('--wy', `${(pendingY - er.top).toFixed(1)}px`);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isScrolling || e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      const btn = target?.closest?.('[data-sheen-btn]') as HTMLElement | null;
      const edge = target?.closest?.('[data-window-edge]') as HTMLElement | null;
      if (!btn && !edge) return;
      pendingBtn = btn;
      pendingEdge = edge;
      pendingX = e.clientX;
      pendingY = e.clientY;
      if (!ptrRaf) ptrRaf = requestAnimationFrame(flushPointer);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      if (measureRaf) cancelAnimationFrame(measureRaf);
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleMeasure);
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
