export type MacAppId =
  | 'finder'
  | 'safari'
  | 'terminal'
  | 'notes'
  | 'telegram'
  | 'discord'
  | 'spotify'
  | 'music';

interface MacAppIconProps {
  id: MacAppId;
  size?: number | string;
  className?: string;
}

/**
 * Authentic macOS app icons extracted directly from installed system & user apps.
 * Root-relative /assets/icons/*.png ensures all prerendered locale routes resolve cleanly.
 */
export function MacAppIcon({ id, size = '100%', className = '' }: MacAppIconProps) {
  const px = typeof size === 'number' ? size : 48;
  return (
    <img
      src={`/assets/icons/${id}.png`}
      alt=""
      width={px}
      height={px}
      decoding="async"
      loading="lazy"
      className={`mac-app-icon ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Monochrome template glyph matching DockFlow's real macOS top-right menu bar icon.
 */
export function DockFlowMenuIcon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 18 18"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.2" y="2.8" width="13.6" height="9.2" rx="2.4" fill="currentColor" opacity="0.92" />
      <rect x="1.8" y="13.6" width="14.4" height="2.2" rx="1.1" fill="currentColor" opacity="0.92" />
    </svg>
  );
}
