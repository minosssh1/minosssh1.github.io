import { useEffect, useRef } from 'react';
import { CONCEPT_PALETTES, getActiveConcept } from '../concept';

interface Props {
  variant?: 'hero' | 'footer';
  className?: string;
}

function createOrbSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return off;

  const [cr, cg, cb] = rgb;
  const r = size / 2;
  const grad = octx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, 1)`);
  grad.addColorStop(0.3, `rgba(${cr}, ${cg}, ${cb}, 0.58)`);
  grad.addColorStop(0.62, `rgba(${cr}, ${cg}, ${cb}, 0.22)`);
  grad.addColorStop(0.86, `rgba(${cr}, ${cg}, ${cb}, 0.06)`);
  grad.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
  octx.fillStyle = grad;
  octx.fillRect(0, 0, size, size);
  return off;
}

export function MonochromeFlowCanvas({ variant = 'hero', className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const palette = CONCEPT_PALETTES[getActiveConcept()];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.classList.contains('perf-lite');
    const isMobile =
      document.documentElement.classList.contains('perf-mobile') ||
      window.matchMedia('(pointer: coarse)').matches;
    // Calm 15 FPS on capable desktops; static single-frame on mobile / perf-lite
    const frameIntervalMs = 66;

    const width = 160;
    const height = 96;
    canvas.width = width;
    canvas.height = height;

    const primarySprite = createOrbSprite(palette.orbPrimary);
    const accentSprite = createOrbSprite(palette.orbAccent);

    let visible = true;
    let scrolling = false;
    let scrollTimer = 0;
    let raf = 0;
    let lastDraw = 0;

    const draw = (tSec: number) => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = palette.canvasBg;
      ctx.fillRect(0, 0, width, height);

      const orbs =
        variant === 'hero'
          ? [
              { x: 0.24 + Math.sin(tSec * 0.24) * 0.13, y: 0.24 + Math.cos(tSec * 0.19) * 0.10, r: 0.72, a: palette.orbAlphas[0], sprite: primarySprite },
              { x: 0.74 + Math.cos(tSec * 0.20) * 0.13, y: 0.18 + Math.sin(tSec * 0.23) * 0.09, r: 0.64, a: palette.orbAlphas[1], sprite: accentSprite },
              { x: 0.50 + Math.sin(tSec * 0.17 + 1.4) * 0.15, y: 0.44 + Math.cos(tSec * 0.21) * 0.09, r: 0.58, a: palette.orbAlphas[2], sprite: primarySprite },
            ]
          : [
              { x: 0.50 + Math.sin(tSec * 0.21) * 0.14, y: 0.70 + Math.cos(tSec * 0.18) * 0.08, r: 0.80, a: palette.orbAlphas[0] * 1.15, sprite: primarySprite },
              { x: 0.24 + Math.cos(tSec * 0.19) * 0.12, y: 0.78 + Math.sin(tSec * 0.25) * 0.08, r: 0.60, a: palette.orbAlphas[1] * 1.1, sprite: accentSprite },
              { x: 0.78 + Math.sin(tSec * 0.24) * 0.11, y: 0.74 + Math.cos(tSec * 0.19) * 0.08, r: 0.62, a: palette.orbAlphas[2] * 1.1, sprite: primarySprite },
            ];

      const maxDim = Math.max(width, height);
      for (const b of orbs) {
        const diam = b.r * maxDim * 2;
        const dx = b.x * width - diam * 0.5;
        const dy = b.y * height - diam * 0.5;
        ctx.globalAlpha = b.a;
        ctx.drawImage(b.sprite, dx, dy, diam, diam);
      }
      ctx.globalAlpha = 1;
    };

    draw(0);
    // Zero idle CPU/GPU wakeups on reduced-motion, mobile, or low-end / non-Apple desktops
    if (reduced || isLite || isMobile) return;

    const resumeIfReady = () => {
      if (visible && !scrolling && document.visibilityState === 'visible' && !raf) {
        raf = requestAnimationFrame(loop);
      }
    };

    const loop = (now: number) => {
      if (visible && !scrolling && document.visibilityState === 'visible') {
        if (now - lastDraw >= frameIntervalMs) {
          lastDraw = now;
          draw(now * 0.001);
        }
        raf = requestAnimationFrame(loop);
      } else {
        raf = 0;
      }
    };
    raf = requestAnimationFrame(loop);

    const onScroll = () => {
      scrolling = true;
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (scrollTimer) window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        scrollTimer = 0;
        resumeIfReady();
      }, 150);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        resumeIfReady();
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVis = () => {
      resumeIfReady();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (scrollTimer) window.clearTimeout(scrollTimer);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [variant]);

  return <canvas ref={ref} className={`flow-canvas ${className}`} aria-hidden="true" />;
}
