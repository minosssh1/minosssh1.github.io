import { useEffect, useRef } from 'react';

interface Props {
  variant?: 'hero' | 'footer';
  className?: string;
}

/**
 * Lightweight atmospheric liquid-obsidian / silver-smoke 2D canvas backdrop.
 * Pre-softened multi-stop radial gradients drawn at 240x140 and upscaled by GPU
 * bilinear filtering — ZERO CSS filter: blur(), smooth on AMD Mesa, Intel UHD,
 * older NVIDIA, and Apple Silicon alike.
 */
export function MonochromeFlowCanvas({ variant = 'hero', className = '' }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.classList.contains('perf-lite');
    const frameIntervalMs = isLite ? 50 : 33; // 20fps lite, 30fps standard

    const width = 240;
    const height = 140;
    canvas.width = width;
    canvas.height = height;

    let visible = true;
    let raf = 0;
    let lastDraw = 0;

    const draw = (tSec: number) => {
      ctx.fillStyle = '#050506';
      ctx.fillRect(0, 0, width, height);

      const blobs =
        variant === 'hero'
          ? [
              { x: 0.24 + Math.sin(tSec * 0.26) * 0.14, y: 0.22 + Math.cos(tSec * 0.20) * 0.11, r: 0.68, a: 0.23 },
              { x: 0.72 + Math.cos(tSec * 0.21) * 0.14, y: 0.16 + Math.sin(tSec * 0.24) * 0.10, r: 0.62, a: 0.18 },
              { x: 0.50 + Math.sin(tSec * 0.18 + 1.4) * 0.16, y: 0.42 + Math.cos(tSec * 0.22) * 0.10, r: 0.56, a: 0.13 },
              { x: 0.85 + Math.cos(tSec * 0.29) * 0.08, y: 0.54 + Math.sin(tSec * 0.22) * 0.09, r: 0.48, a: 0.09 },
            ]
          : [
              { x: 0.50 + Math.sin(tSec * 0.22) * 0.15, y: 0.70 + Math.cos(tSec * 0.19) * 0.08, r: 0.78, a: 0.30 },
              { x: 0.22 + Math.cos(tSec * 0.20) * 0.13, y: 0.78 + Math.sin(tSec * 0.26) * 0.08, r: 0.58, a: 0.22 },
              { x: 0.78 + Math.sin(tSec * 0.25) * 0.12, y: 0.74 + Math.cos(tSec * 0.20) * 0.08, r: 0.60, a: 0.22 },
            ];

      for (const b of blobs) {
        const cx = b.x * width;
        const cy = b.y * height;
        const rad = b.r * Math.max(width, height);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, `rgba(214, 214, 222, ${b.a})`);
        grad.addColorStop(0.28, `rgba(148, 148, 156, ${b.a * 0.62})`);
        grad.addColorStop(0.58, `rgba(74, 74, 82, ${b.a * 0.26})`);
        grad.addColorStop(0.82, `rgba(28, 28, 32, ${b.a * 0.08})`);
        grad.addColorStop(1, 'rgba(5, 5, 6, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      if (!isLite) {
        for (let i = 0; i < 4; i++) {
          const lx = ((i + 0.5) / 4) * width + Math.sin(tSec * 0.15 + i) * width * 0.05;
          const lg = ctx.createLinearGradient(lx - width * 0.12, 0, lx + width * 0.12, 0);
          lg.addColorStop(0, 'rgba(255,255,255,0)');
          lg.addColorStop(0.5, 'rgba(255,255,255,0.022)');
          lg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = lg;
          ctx.fillRect(0, 0, width, height);
        }
      }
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
