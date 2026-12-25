import { useEffect, useRef } from 'react';

interface Props {
  variant?: 'hero' | 'footer';
  className?: string;
}

/**
 * Ultra-lightweight atmospheric monochrome flow backdrop.
 * Pre-bakes a single soft silver-smoke radial orb sprite once on mount and
 * stamps 3 sprites at 160x96 with zero per-frame gradient allocations or CSS blur.
 */
function createOrbSprite(): HTMLCanvasElement {
  const size = 128;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return off;

  const r = size / 2;
  const grad = octx.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(214, 214, 222, 1)');
  grad.addColorStop(0.28, 'rgba(148, 148, 156, 0.62)');
  grad.addColorStop(0.58, 'rgba(74, 74, 82, 0.26)');
  grad.addColorStop(0.84, 'rgba(28, 28, 32, 0.08)');
  grad.addColorStop(1, 'rgba(5, 5, 6, 0)');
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

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.classList.contains('perf-lite');
    const frameIntervalMs = isLite ? 72 : 50; // 14fps lite, 20fps standard

    const width = 160;
    const height = 96;
    canvas.width = width;
    canvas.height = height;

    const orbSprite = createOrbSprite();
    let visible = true;
    let raf = 0;
    let lastDraw = 0;

    const draw = (tSec: number) => {
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#050506';
      ctx.fillRect(0, 0, width, height);

      const orbs =
        variant === 'hero'
          ? [
              { x: 0.24 + Math.sin(tSec * 0.26) * 0.14, y: 0.22 + Math.cos(tSec * 0.20) * 0.11, r: 0.68, a: 0.24 },
              { x: 0.72 + Math.cos(tSec * 0.21) * 0.14, y: 0.16 + Math.sin(tSec * 0.24) * 0.10, r: 0.62, a: 0.19 },
              { x: 0.50 + Math.sin(tSec * 0.18 + 1.4) * 0.16, y: 0.42 + Math.cos(tSec * 0.22) * 0.10, r: 0.56, a: 0.14 },
            ]
          : [
              { x: 0.50 + Math.sin(tSec * 0.22) * 0.15, y: 0.70 + Math.cos(tSec * 0.19) * 0.08, r: 0.78, a: 0.30 },
              { x: 0.22 + Math.cos(tSec * 0.20) * 0.13, y: 0.78 + Math.sin(tSec * 0.26) * 0.08, r: 0.58, a: 0.22 },
              { x: 0.78 + Math.sin(tSec * 0.25) * 0.12, y: 0.74 + Math.cos(tSec * 0.20) * 0.08, r: 0.60, a: 0.22 },
            ];

      const maxDim = Math.max(width, height);
      for (const b of orbs) {
        const diam = b.r * maxDim * 2;
        const dx = b.x * width - diam * 0.5;
        const dy = b.y * height - diam * 0.5;
        ctx.globalAlpha = b.a;
        ctx.drawImage(orbSprite, dx, dy, diam, diam);
      }
      ctx.globalAlpha = 1;
    };

    draw(0);
    if (reduced) return;

    const loop = (now: number) => {
      if (visible && document.visibilityState === 'visible') {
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

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !raf && document.visibilityState === 'visible') {
          raf = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const onVis = () => {
      if (document.visibilityState === 'visible' && visible && !raf) {
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [variant]);

  return <canvas ref={ref} className={`flow-canvas ${className}`} aria-hidden="true" />;
}
