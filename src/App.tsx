import { useEffect } from 'react';
import { TopNav } from './components/TopNav';
import { HeroSection } from './sections/HeroSection';
import { DesignBentoSection } from './sections/DesignBentoSection';
import { SmartCloseSection } from './sections/SmartCloseSection';
import { ArchitectureBandSection } from './sections/ArchitectureBandSection';
import { ControlsSection } from './sections/ControlsSection';
import { FaqSection } from './sections/FaqSection';
import { FooterSection } from './sections/FooterSection';

function detectPerfMobile(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse = window.matchMedia?.('(hover: none) and (pointer: coarse)').matches ?? false;
  const mobileUA = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return coarse || mobileUA;
}

function detectPerfLite(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const cores = typeof nav.hardwareConcurrency === 'number' ? nav.hardwareConcurrency : 8;
  const mem = typeof nav.deviceMemory === 'number' ? nav.deviceMemory : 8;
  const saveData = nav.connection?.saveData === true;
  const reduceTransparency =
    window.matchMedia?.('(prefers-reduced-transparency: reduce)').matches ?? false;
  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const nonAppleDesktop = /Windows|Linux/i.test(ua) && !isAndroid;
  const constrainedAndroid = isAndroid && (cores <= 6 || mem <= 4);
  return cores <= 4 || mem <= 4 || saveData || reduceTransparency || nonAppleDesktop || constrainedAndroid;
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
  canBeSticky: boolean;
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
    const isMobile = detectPerfMobile();
    const isLite = detectPerfLite();
    const isConstrained = isLite || isMobile;

    if (isMobile) {
      document.documentElement.classList.add('perf-mobile');
    }
    if (isLite) {
      document.documentElement.classList.add('perf-lite');
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    const bandEl = document.getElementById('architecture');
    const bandBgEl = bandEl?.querySelector<HTMLElement>('.band-section__bg') ?? null;

    if (reduced) {
      for (const el of nodes) {
        el.style.opacity = '1';
        el.style.transform = 'none';
      }
      if (bandBgEl) {
        bandBgEl.style.opacity = '1';
        bandBgEl.style.transform = 'none';
      }
      return;
    }

    const items: RevealItem[] = nodes.map((el) => {
      let delayBias = 0;
      if (el.classList.contains('reveal-d1')) delayBias = 0.04;
      else if (el.classList.contains('reveal-d2')) delayBias = 0.08;
      else if (el.classList.contains('reveal-d3')) delayBias = 0.12;
      return {
        el,
        canBeSticky: el.classList.contains('faq-aside'),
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

    const settleEps = isConstrained ? 0.004 : 0.0015;
    const dampSpeed = isConstrained ? 16 : 12;

    let vh = window.innerHeight || 1;
    let bandTop = 0;
    let bandHeight = 0;
    let bandCur = 0;
    let bandTarget = 0;
    let bandLastOp = -1;
    let bandWillChangeActive = false;

    let raf = 0;
    let measureTimer = 0;
    let measureRaf = 0;
    let lastTime = 0;
    let isScrolling = false;
    let scrollEndTimer = 0;

    const measureLayout = () => {
      vh = window.innerHeight || 1;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.canBeSticky && item.el.parentElement) {
          const cs = getComputedStyle(item.el);
          if (cs.position === 'sticky') {
            item.isSticky = true;
            item.stickyTop = parseFloat(cs.top) || 0;
            item.parentTop = getDocumentTop(item.el.parentElement);
            item.parentBottom = item.parentTop + item.el.parentElement.offsetHeight;
            item.docTop = item.parentTop;
          } else {
            item.isSticky = false;
            item.stickyTop = 0;
            item.parentTop = 0;
            item.parentBottom = 0;
            item.docTop = getDocumentTop(item.el);
          }
        } else {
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

      const shouldPromote = value > 0.001 && value < 0.999;
      if (shouldPromote !== item.willChangeActive) {
        item.willChangeActive = shouldPromote;
        setWillChange(item.el, shouldPromote);
      }

      if (Math.abs(e - item.lastOp) > 0.0008 || Math.abs(y - item.lastY) > 0.08) {
        item.lastOp = e;
        item.lastY = y;
        item.el.style.opacity = e.toFixed(3);
        if (e > 0.999) {
          item.el.style.transform = 'translate3d(0,0,0)';
        } else if (isConstrained) {
          item.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
        } else {
          const sc = 0.988 + 0.012 * e;
          item.el.style.transform = `translate3d(0,${y.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
        }
      }
    };

    const applyBandBg = (value: number) => {
      if (!bandBgEl) return;
      const shouldPromote = value > 0.001 && value < 0.999;
      if (shouldPromote !== bandWillChangeActive) {
        bandWillChangeActive = shouldPromote;
        setWillChange(bandBgEl, shouldPromote);
      }
      if (Math.abs(value - bandLastOp) > 0.0008) {
        bandLastOp = value;
        const op = 0.28 + 0.72 * value;
        bandBgEl.style.opacity = op.toFixed(3);
        if (value > 0.999) {
          bandBgEl.style.transform = 'scale3d(1,1,1)';
        } else {
          const sx = 0.955 + 0.045 * value;
          bandBgEl.style.transform = `scale3d(${sx.toFixed(4)},1,1)`;
        }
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

      if (bandBgEl && bandHeight > 0) {
        const top = bandTop - scrollY;
        const raw = (vh * 0.96 - top) / (vh * 0.72);
        const t = clamp01(raw);
        bandTarget = t * t * (3 - 2 * t);
      }
    };

    const step = (now: number) => {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) * 0.001)) : 0.016;
      lastTime = now;
      const alpha = 1 - Math.exp(-dampSpeed * dt);

      readTargets();

      let needsMore = false;
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const diff = item.target - item.cur;
        if (Math.abs(diff) < settleEps) {
          item.cur = item.target;
          const e = item.cur * item.cur * (3 - 2 * item.cur);
          if (Math.abs(e - item.lastOp) < 0.001 && !item.willChangeActive) {
            continue;
          }
        } else {
          item.cur += diff * alpha;
          needsMore = true;
        }
        applyReveal(item, item.cur);
      }

      if (bandBgEl) {
        const bDiff = bandTarget - bandCur;
        if (Math.abs(bDiff) < settleEps) {
          bandCur = bandTarget;
        } else {
          bandCur += bDiff * alpha;
          needsMore = true;
        }
        applyBandBg(bandCur);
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

    const scheduleDebouncedMeasure = () => {
      if (measureTimer) window.clearTimeout(measureTimer);
      measureTimer = window.setTimeout(() => {
        measureTimer = 0;
        scheduleMeasure();
      }, 120);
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
    if (bandBgEl) {
      bandCur = bandTarget;
      applyBandBg(bandCur);
    }

    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) scheduleMeasure();
    });

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(scheduleDebouncedMeasure)
        : null;
    ro?.observe(document.body);

    // Skip cursor-tracking listeners completely on mobile & perf-lite hardware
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
    window.addEventListener('resize', scheduleDebouncedMeasure, { passive: true });
    if (!isConstrained) {
      document.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    return () => {
      disposed = true;
      if (raf) cancelAnimationFrame(raf);
      if (measureRaf) cancelAnimationFrame(measureRaf);
      if (ptrRaf) cancelAnimationFrame(ptrRaf);
      if (measureTimer) window.clearTimeout(measureTimer);
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      ro?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', scheduleDebouncedMeasure);
      if (!isConstrained) {
        document.removeEventListener('pointermove', onPointerMove);
      }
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
