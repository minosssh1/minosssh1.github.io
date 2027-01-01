import { useId } from 'react';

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
 * Refined macOS-style squircle app icons crafted with clean soft gradients
 * and top inner specular rim highlight.
 */
export function MacAppIcon({ id, size = '100%', className = '' }: MacAppIconProps) {
  const uid = useId().replace(/:/g, '');
  const g1 = `g1-${uid}`;
  const g2 = `g2-${uid}`;
  const g3 = `g3-${uid}`;
  const rim = `rim-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`mac-app-icon ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={rim} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(255,255,255,0.42)" />
          <stop offset="35%" stopColor="rgba(255,255,255,0.06)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.18)" />
        </linearGradient>

        {id === 'finder' && (
          <>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6eb4f7" />
              <stop offset="100%" stopColor="#2c7be5" />
            </linearGradient>
            <linearGradient id={g2} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8fbff" />
              <stop offset="100%" stopColor="#d8e3f2" />
            </linearGradient>
          </>
        )}

        {id === 'safari' && (
          <>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e5eaf2" />
            </linearGradient>
            <radialGradient id={g2} cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#58b8ff" />
              <stop offset="58%" stopColor="#2178e8" />
              <stop offset="100%" stopColor="#1456b8" />
            </radialGradient>
          </>
        )}

        {id === 'terminal' && (
          <>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c7ccd4" />
              <stop offset="100%" stopColor="#7a808b" />
            </linearGradient>
            <linearGradient id={g2} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#282b31" />
              <stop offset="100%" stopColor="#14161a" />
            </linearGradient>
          </>
        )}

        {id === 'notes' && (
          <>
            <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fffdf7" />
              <stop offset="100%" stopColor="#f2ede2" />
            </linearGradient>
            <linearGradient id={g2} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f8cf5c" />
              <stop offset="100%" stopColor="#e2aa2d" />
            </linearGradient>
          </>
        )}

        {id === 'telegram' && (
          <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4bb6f0" />
            <stop offset="100%" stopColor="#1e88d5" />
          </linearGradient>
        )}

        {id === 'discord' && (
          <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#727cf5" />
            <stop offset="100%" stopColor="#4e58cf" />
          </linearGradient>
        )}

        {id === 'spotify' && (
          <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#35d172" />
            <stop offset="100%" stopColor="#18a34d" />
          </linearGradient>
        )}

        {id === 'music' && (
          <linearGradient id={g1} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fc5c72" />
            <stop offset="100%" stopColor="#e22c4a" />
          </linearGradient>
        )}

        <clipPath id={g3}>
          <rect x="2" y="2" width="60" height="60" rx="14.2" />
        </clipPath>
      </defs>

      {id === 'finder' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <path d="M35 2h27v60H30c0-15 3.5-24 6.5-28.5H28.5C30 22 33 10 35 2Z" fill={`url(#${g2})`} />
          <path d="M35 2C33 10 30 22 28.5 33.5H36.5C33.5 38 30 47 30 62" fill="none" stroke="rgba(22,42,74,0.22)" strokeWidth="1.6" />
          <rect x="19" y="20" width="4" height="9.5" rx="2" fill="#182b48" />
          <rect x="41" y="20" width="4" height="9.5" rx="2" fill="#182b48" />
          <path d="M16 42.5c8.5 7 23.5 7 32 0" fill="none" stroke="#182b48" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}

      {id === 'safari' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <circle cx="32" cy="32" r="23.5" fill={`url(#${g2})`} />
          <circle cx="32" cy="32" r="23.5" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
          {Array.from({ length: 16 }).map((_, i) => {
            const ang = (i * 22.5 * Math.PI) / 180;
            const major = i % 2 === 0;
            const r1 = major ? 17.5 : 19.5;
            const r2 = 22.2;
            return (
              <line
                key={i}
                x1={32 + Math.cos(ang) * r1}
                y1={32 + Math.sin(ang) * r1}
                x2={32 + Math.cos(ang) * r2}
                y2={32 + Math.sin(ang) * r2}
                stroke="rgba(255,255,255,0.82)"
                strokeWidth={major ? 1.5 : 0.9}
                strokeLinecap="round"
              />
            );
          })}
          <g transform="rotate(42 32 32)">
            <polygon points="32,12 36.2,32 27.8,32" fill="#ff544a" />
            <polygon points="32,52 36.2,32 27.8,32" fill="#f7f9fc" />
            <circle cx="32" cy="32" r="1.8" fill="rgba(20,30,50,0.35)" />
          </g>
        </g>
      )}

      {id === 'terminal' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <rect x="6" y="6" width="52" height="52" rx="10.5" fill={`url(#${g2})`} />
          <path d="M16.5 21.5 26 28.5 16.5 35.5" fill="none" stroke="#f4f6fa" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="29.5" y1="36" x2="41.5" y2="36" stroke="#f4f6fa" strokeWidth="4.2" strokeLinecap="round" />
        </g>
      )}

      {id === 'notes' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <rect x="2" y="2" width="60" height="17" fill={`url(#${g2})`} />
          <line x1="2" y1="22.5" x2="62" y2="22.5" stroke="rgba(110,94,64,0.22)" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
          <line x1="10" y1="32" x2="54" y2="32" stroke="rgba(110,94,64,0.18)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="42" x2="54" y2="42" stroke="rgba(110,94,64,0.18)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="10" y1="52" x2="40" y2="52" stroke="rgba(110,94,64,0.16)" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}

      {id === 'telegram' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <path
            d="M47.8 18.4 15.2 31c-2.2.9-2.2 2.1-.4 2.7l8.4 2.6 19.4-12.2c.9-.6 1.7-.3 1.1.4L28 38.7l-.6 8.6c.8 0 1.2-.4 1.7-.8l4.1-4 8.5 6.3c1.6.9 2.7.4 3.1-1.5l5.5-26.2c.6-2.3-.9-3.3-2.5-2.7z"
            fill="#ffffff"
          />
        </g>
      )}

      {id === 'discord' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <path
            transform="translate(11 12) scale(1.75)"
            fill="#ffffff"
            d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.11 13.11 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029zM8.02 15.33c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.086-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.332-.946 2.418-2.157 2.418z"
          />
        </g>
      )}

      {id === 'spotify' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <g fill="none" stroke="#101814" strokeLinecap="round">
            <path d="M17.5 24.5c9.8-2.9 21-2.2 30.2 2.7" strokeWidth="4.6" />
            <path d="M19.8 33.8c8.2-2.4 17.4-1.8 25 2.2" strokeWidth="4.1" />
            <path d="M22.2 42.6c6.5-1.8 13.7-1.3 19.7 1.8" strokeWidth="3.6" />
          </g>
        </g>
      )}

      {id === 'music' && (
        <g clipPath={`url(#${g3})`}>
          <rect x="2" y="2" width="60" height="60" fill={`url(#${g1})`} />
          <path
            transform="translate(11 11) scale(1.75)"
            fill="#ffffff"
            d="M18.6 3.2c-.3-.06-.6-.03-.88.04L9.7 5.28c-.68.17-1.2.8-1.2 1.52v9.15c-.47-.23-1.04-.35-1.65-.31-1.66.11-2.92 1.18-2.83 2.4.09 1.21 1.49 2.11 3.15 2 1.59-.1 2.83-1.11 2.83-2.29V9.68l7.5-1.9v5.97c-.47-.23-1.04-.35-1.65-.31-1.66.11-2.92 1.18-2.83 2.4.09 1.21 1.49 2.11 3.15 2 1.59-.1 2.83-1.11 2.83-2.29V4.52c0-.66-.42-1.2-1-1.32z"
          />
        </g>
      )}

      <rect
        x="2.5"
        y="2.5"
        width="59"
        height="59"
        rx="13.8"
        fill="none"
        stroke={`url(#${rim})`}
        strokeWidth="1"
      />
    </svg>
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
