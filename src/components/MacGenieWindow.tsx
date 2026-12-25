import { useEffect, useRef } from 'react';

interface MacGenieWindowProps {
  variant?: 'hero' | 'compact';
  mode?: 'genie' | 'instant';
  appName?: string;
  minimized: boolean;
  /** Target Dock icon center X as fraction of canvas width (0..1) */
  targetXFrac?: number;
  /** Bottom anchor Y as fraction of canvas height where window pours into Dock (0..1) */
  dockYFrac?: number;
  /** Optional click handler when user clicks on the window surface */
  onClick?: () => void;
  ariaLabel?: string;
  className?: string;
}

const SLICE_COUNT = 36;
const GENIE_DURATION_MS = 580;
const INSTANT_DURATION_MS = 170;

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/**
 * Draws a crisp monochrome macOS window snapshot once onto an offscreen canvas.
 * Re-rendered only when canvas dimensions, DPR, variant, or appName change.
 */
function renderWindowSnapshot(
  w: number,
  h: number,
  dpr: number,
  variant: 'hero' | 'compact',
  appName: string
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = Math.max(2, Math.round(w * dpr));
  off.height = Math.max(2, Math.round(h * dpr));
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  ctx.scale(dpr, dpr);

  const radius = variant === 'hero' ? Math.max(12, Math.min(20, w * 0.03)) : Math.max(12, Math.min(18, w * 0.045));
  const pad = 1.5;
  const rx = pad;
  const ry = pad;
  const rw = w - pad * 2;
  const rh = h - pad * 2;

  ctx.save();
  roundRectPath(ctx, rx, ry, rw, rh, radius);
  ctx.clip();

  // Window base gradient (dark obsidian anodized aluminum)
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1e1e23');
  bg.addColorStop(0.18, '#17171b');
  bg.addColorStop(1, '#101014');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top surface sheen
  const sheen = ctx.createRadialGradient(w * 0.5, 0, 0, w * 0.5, 0, w * 0.72);
  sheen.addColorStop(0, 'rgba(255,255,255,0.08)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h * 0.45);

  // Titlebar
  const barH = Math.max(26, Math.min(42, h * (variant === 'hero' ? 0.145 : 0.175)));
  ctx.fillStyle = 'rgba(255,255,255,0.032)';
  ctx.fillRect(0, 0, w, barH);
  ctx.fillStyle = 'rgba(255,255,255,0.075)';
  ctx.fillRect(0, barH - 1, w, 1);

  // Traffic light dots (monochrome silver matching site palette)
  const dotR = Math.max(3.5, Math.min(5.5, barH * 0.145));
  const dotGap = dotR * 3.1;
  const dotStartX = rx + Math.max(12, w * 0.034);
  const dotY = barH / 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(dotStartX + i * dotGap, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = i === 0 ? 'rgba(255,255,255,0.56)' : 'rgba(255,255,255,0.20)';
    ctx.fill();
  }

  // Title text
  ctx.fillStyle = 'rgba(255,255,255,0.58)';
  ctx.font = `500 ${Math.max(10, Math.min(13.5, barH * 0.34))}px -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(appName, w / 2, dotY + 0.5);

  // Body content
  const bodyPad = Math.max(12, Math.min(26, w * 0.044));
  const bodyX = rx + bodyPad;
  const bodyY = barH + bodyPad * 0.85;
  const bodyW = rw - bodyPad * 2;
  const bodyH = rh - barH - bodyPad * 1.7;

  if (variant === 'hero') {
    const sbW = bodyW * 0.30;
    const gap = Math.max(10, bodyW * 0.03);
    const itemH = Math.max(14, Math.min(28, bodyH * 0.165));
    const itemGap = Math.max(6, bodyH * 0.045);

    for (let i = 0; i < 4; i++) {
      const iy = bodyY + i * (itemH + itemGap);
      if (iy + itemH > bodyY + bodyH) break;
      roundRectPath(ctx, bodyX, iy, sbW, itemH, 7);
      ctx.fillStyle = i === 0 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.045)';
      ctx.fill();
      if (i === 0) {
        roundRectPath(ctx, bodyX + 10, iy + itemH * 0.38, sbW * 0.58, Math.max(3, itemH * 0.24), 99);
        ctx.fillStyle = 'rgba(255,255,255,0.62)';
        ctx.fill();
      } else {
        roundRectPath(ctx, bodyX + 10, iy + itemH * 0.38, sbW * (0.45 + (i % 2) * 0.18), Math.max(3, itemH * 0.22), 99);
        ctx.fillStyle = 'rgba(255,255,255,0.16)';
        ctx.fill();
      }
    }

    // Main panel card
    const cx = bodyX + sbW + gap;
    const cw = bodyW - sbW - gap;
    roundRectPath(ctx, cx, bodyY, cw, bodyH, Math.max(8, Math.min(14, cw * 0.045)));
    const cardBg = ctx.createLinearGradient(cx, bodyY, cx + cw, bodyY + bodyH);
    cardBg.addColorStop(0, 'rgba(255,255,255,0.075)');
    cardBg.addColorStop(1, 'rgba(255,255,255,0.02)');
    ctx.fillStyle = cardBg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Subtle UI layout lines inside main panel depending on app
    const cPad = Math.max(12, cw * 0.065);
    const barH1 = Math.max(5, Math.min(9, bodyH * 0.055));
    if (appName === 'Terminal') {
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      roundRectPath(ctx, cx + cPad, bodyY + cPad, cw * 0.42, barH1, 99);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      roundRectPath(ctx, cx + cPad, bodyY + cPad + barH1 * 2.4, cw * 0.68, barH1 * 0.85, 99);
      ctx.fill();
      roundRectPath(ctx, cx + cPad, bodyY + cPad + barH1 * 4.4, cw * 0.54, barH1 * 0.85, 99);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.82)';
      roundRectPath(ctx, cx + cPad, bodyY + cPad + barH1 * 6.8, cw * 0.14, barH1, 99);
      ctx.fill();
    } else if (appName === 'Safari') {
      roundRectPath(ctx, cx + cPad, bodyY + cPad, cw - cPad * 2, barH1 * 2.6, 8);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      roundRectPath(ctx, cx + cPad, bodyY + bodyH - cPad - barH1 * 2.8, cw * 0.62, barH1, 99);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      roundRectPath(ctx, cx + cPad, bodyY + bodyH - cPad - barH1, cw * 0.42, barH1, 99);
      ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.80)';
      roundRectPath(ctx, cx + cPad, bodyY + bodyH - cPad - barH1 * 2.8, cw * 0.64, barH1, 99);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.24)';
      roundRectPath(ctx, cx + cPad, bodyY + bodyH - cPad - barH1, cw * 0.42, barH1, 99);
      ctx.fill();
    }
  } else {
    // Compact window card for #design bento
    const lineH = Math.max(8, Math.min(12, bodyH * 0.085));
    roundRectPath(ctx, bodyX, bodyY, bodyW * 0.46, lineH, 99);
    ctx.fillStyle = 'rgba(255,255,255,0.76)';
    ctx.fill();

    roundRectPath(ctx, bodyX, bodyY + lineH * 1.85, bodyW * 0.78, lineH * 0.82, 99);
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fill();

    const boxY = bodyY + lineH * 3.8;
    const boxH = Math.max(20, bodyY + bodyH - boxY);
    roundRectPath(ctx, bodyX, boxY, bodyW, boxH, 10);
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.075)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Fine internal detail rows inside box
    const innerPad = Math.max(10, boxH * 0.18);
    roundRectPath(ctx, bodyX + innerPad, boxY + innerPad, bodyW * 0.36, 5, 99);
    ctx.fillStyle = 'rgba(255,255,255,0.24)';
    ctx.fill();
    roundRectPath(ctx, bodyX + innerPad, boxY + innerPad + 13, bodyW * 0.56, 5, 99);
    ctx.fillStyle = 'rgba(255,255,255,0.11)';
    ctx.fill();
  }

  ctx.restore();

  // Crisp outer window border + specular top edge
  roundRectPath(ctx, rx, ry, rw, rh, radius);
  ctx.strokeStyle = 'rgba(255,255,255,0.17)';
  ctx.lineWidth = 1;
  ctx.stroke();

  return off;
}

/**
 * True two-phase Quartz-style macOS Genie strip-warp renderer on 2D <canvas>.
 * Zero idle rAF — runs strictly while transitioning between open/minimized states.
 */
export function MacGenieWindow({
  variant = 'hero',
  mode = 'genie',
  appName = 'DockFlow',
  minimized,
  targetXFrac = 0.5,
  dockYFrac,
  onClick,
  ariaLabel,
  className = '',
}: MacGenieWindowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(minimized ? 1 : 0);
  const targetRef = useRef(minimized ? 1 : 0);
  const rafRef = useRef(0);
  const inViewRef = useRef(true);
  const snapshotRef = useRef<HTMLCanvasElement | null>(null);
  const layoutRef = useRef({
    w: 0,
    h: 0,
    dpr: 1,
    winX: 0,
    winY: 0,
    winW: 0,
    winH: 0,
    dockY: 0,
  });
  const propsRef = useRef({ variant, mode, appName, targetXFrac, dockYFrac });
  propsRef.current = { variant, mode, appName, targetXFrac, dockYFrac };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isLite = document.documentElement.classList.contains('perf-lite');
    const maxDpr = isLite ? 1.25 : 1.5;

    const computeAndCache = () => {
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(120, Math.round(rect.width));
      const h = Math.max(120, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const { variant: v, appName: name, dockYFrac: dyf } = propsRef.current;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'low';

      // Window resting frame inside stage canvas
      const winW = v === 'hero' ? w * 0.58 : w * 0.68;
      const winH = v === 'hero' ? h * 0.58 : Math.min(h * 0.44, winW * 0.65);
      const winX = (w - winW) / 2;
      const winY = v === 'hero' ? h * 0.16 : h * 0.18;
      const dockY = (dyf ?? (v === 'hero' ? 0.855 : 0.725)) * h;

      layoutRef.current = { w, h, dpr, winX, winY, winW, winH, dockY };
      snapshotRef.current = renderWindowSnapshot(winW, winH, dpr, v, name);
    };

    const drawFrame = (progress: number) => {
      const { w, h, dpr, winX, winY, winW, winH, dockY } = layoutRef.current;
      const snap = snapshotRef.current;
      if (!snap || w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      if (progress >= 0.999) return;

      const { targetXFrac: txF, variant: v, mode: m } = propsRef.current;
      const iconCenterX = txF * w;
      const iconWidth = v === 'hero' ? Math.max(26, Math.min(50, w * 0.044)) : Math.max(24, Math.min(40, w * 0.068));

      // Instant minimize mode: brisk fade + gentle settle
      if (m === 'instant' || reduced) {
        const e = easeInOutCubic(progress);
        const s = 1 - e * 0.12;
        const dw = winW * s;
        const dh = winH * s;
        const dx = winX + (winW - dw) / 2;
        const dy = winY + (winH - dh) / 2 + e * 22;
        ctx.save();
        ctx.globalAlpha = 1 - e;
        ctx.drawImage(snap, 0, 0, snap.width, snap.height, dx, dy, dw, dh);
        ctx.restore();
        return;
      }

      // Resting state: draw crisp unwarped window (no canvas shadowBlur stall)
      if (progress <= 0.001) {
        ctx.drawImage(snap, 0, 0, snap.width, snap.height, winX, winY, winW, winH);
        return;
      }

      // TRUE TWO-PHASE MACOS GENIE WARP
      // Phase 1: Funnel pinch along a cosine S-curve from window edges toward the Dock icon.
      // Phase 2: Window top & bottom slide smoothly down into the Dock neck.
      const p1 = easeInOutCubic(clamp01(progress / 0.44));
      const p2 = easeInOutCubic(clamp01((progress - 0.24) / 0.76));

      const topY = winY + (dockY - winY) * p2;
      const botTargetY = Math.min(dockY, winY + winH + (dockY - (winY + winH)) * Math.min(1, p1 * 1.15));
      const botY = botTargetY + (dockY - botTargetY) * p2;
      const totalDrawH = Math.max(0.5, botY - topY);

      const srcW = snap.width;
      const srcH = snap.height;
      const sliceSrcH = srcH / SLICE_COUNT;
      const sliceDstH = totalDrawH / SLICE_COUNT;

      // Global subtle transparency only right as the final sliver enters the Dock
      const fadeAlpha = progress > 0.78 ? clamp01(1 - (progress - 0.78) / 0.22) : 1;

      const winLeft = winX;
      const winRight = winX + winW;
      const iconLeft = iconCenterX - iconWidth * 0.5;
      const iconRight = iconCenterX + iconWidth * 0.5;

      // Soft dynamic shadow fading out as it pours into the Dock
      ctx.save();
      ctx.globalAlpha = fadeAlpha;
      const overlap = 1.0; // eliminates hairline sub-pixel seams between adjacent strips

      for (let i = 0; i < SLICE_COUNT; i++) {
        const vNorm = (i + 0.5) / SLICE_COUNT; // 0 = top edge, 1 = bottom edge
        // Screen-space Y relative to the resting window-to-dock corridor
        const dstY = topY + i * sliceDstH;
        const funnelSpan = Math.max(1, dockY - winY);
        const yFactor = clamp01((dstY - winY) / funnelSpan);

        // Cosine S-curve gives the signature graceful curved neck of macOS Quartz Genie
        const sCurve = 0.5 - 0.5 * Math.cos(Math.PI * Math.pow(yFactor, 0.85));
        const pinch = clamp01(p1 * sCurve + p2 * (1 - p1 * sCurve) * (0.28 + 0.72 * sCurve));

        // Slight additional horizontal ease for upper slices as they enter the neck
        const topNeck = clamp01(p2 * 0.92 * (0.35 + 0.65 * vNorm));
        const t = clamp01(Math.max(pinch, topNeck));

        const left = winLeft + (iconLeft - winLeft) * t;
        const right = winRight + (iconRight - winRight) * t;
        const dstW = Math.max(1.5, right - left);

        ctx.drawImage(
          snap,
          0,
          i * sliceSrcH,
          srcW,
          sliceSrcH + (i < SLICE_COUNT - 1 ? 0.5 * dpr : 0),
          left,
          dstY,
          dstW,
          sliceDstH + overlap
        );
      }

      ctx.restore();
    };

    computeAndCache();
    drawFrame(progressRef.current);

    const onResize = () => {
      computeAndCache();
      drawFrame(progressRef.current);
    };
    window.addEventListener('resize', onResize, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    // Store imperative animator on DOM node for state effect below
    (canvas as HTMLCanvasElement & { __genieRedraw?: () => void }).__genieRedraw = () => {
      const start = progressRef.current;
      const end = targetRef.current;
      if (Math.abs(end - start) < 0.001) {
        drawFrame(end);
        return;
      }

      if (!inViewRef.current || document.visibilityState !== 'visible') {
        if (rafRef.current) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = 0;
        }
        progressRef.current = end;
        drawFrame(end);
        return;
      }

      const dur =
        reduced ? 0 : propsRef.current.mode === 'instant' ? INSTANT_DURATION_MS : GENIE_DURATION_MS;
      if (dur === 0) {
        progressRef.current = end;
        drawFrame(end);
        return;
      }

      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const t0 = performance.now();
      const span = Math.max(0.05, Math.abs(end - start));
      const actualDur = dur * Math.min(1, span);

      const step = (now: number) => {
        const u = clamp01((now - t0) / actualDur);
        progressRef.current = start + (end - start) * u;
        drawFrame(progressRef.current);
        if (u < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = 0;
        }
      };
      rafRef.current = requestAnimationFrame(step);
    };

    return () => {
      io.disconnect();
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      window.removeEventListener('resize', onResize);
      delete (canvas as HTMLCanvasElement & { __genieRedraw?: () => void }).__genieRedraw;
    };
  }, [variant, appName]);

  // Animate strictly on minimized state changes
  useEffect(() => {
    targetRef.current = minimized ? 1 : 0;
    const canvas = canvasRef.current as (HTMLCanvasElement & { __genieRedraw?: () => void }) | null;
    canvas?.__genieRedraw?.();
  }, [minimized, mode, targetXFrac]);

  return (
    <canvas
      ref={canvasRef}
      className={`mac-genie-canvas ${className}`}
      onClick={onClick}
      role="img"
      aria-label={ariaLabel ?? `${appName} — ${minimized ? 'minimized' : 'open'}`}
    />
  );
}
