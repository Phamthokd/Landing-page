import { useId } from 'react';
import type { IconKey } from '@/types/content';

export function BrandLogo() {
  const uid = useId().replace(/:/g, '');
  const bgId = `nx-bg-${uid}`;
  const goldId = `nx-gold-${uid}`;
  const nodeId = `nx-node-${uid}`;

  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <defs>
        <linearGradient id={bgId} x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0f4a37" />
          <stop offset="100%" stopColor="#072219" />
        </linearGradient>
        <linearGradient id={goldId} x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5e3be" />
          <stop offset="55%" stopColor="#dfc492" />
          <stop offset="100%" stopColor="#c39d5f" />
        </linearGradient>
        <linearGradient id={nodeId} x1="20" y1="20" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ef0c4" />
          <stop offset="100%" stopColor="#19b97e" />
        </linearGradient>
      </defs>

      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="12"
        fill={`url(#${bgId})`}
        stroke={`url(#${goldId})`}
        strokeWidth="1.5"
        strokeOpacity="0.8"
      />
      <rect
        x="5"
        y="5"
        width="38"
        height="38"
        rx="9.5"
        fill="none"
        stroke="#dfc492"
        strokeWidth="0.75"
        strokeOpacity="0.2"
      />

      <path
        d="M13.5 34.5V15.2a1.7 1.7 0 0 1 1.7-1.7h2.6v21h-4.3ZM30.2 13.5h4.3v19.3a1.7 1.7 0 0 1-1.7 1.7h-2.6v-21Z"
        fill={`url(#${goldId})`}
      />
      <path
        d="M14.2 13.5h4.7l14.9 21h-4.7l-14.9-21Z"
        fill={`url(#${goldId})`}
      />

      <circle cx="24" cy="24" r="5.6" fill="#08291f" />
      <circle cx="24" cy="24" r="3.4" fill={`url(#${nodeId})`} />
      <circle cx="32.35" cy="15.8" r="1.4" fill="#63dba6" />
    </svg>
  );
}

export function SolutionIcon({ name }: { name: IconKey }) {
  switch (name) {
    case 'port':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M5 31h38l-5 11H11zM12 31v-8h10v8M22 31v-8h10v8M17 23v-8h10v8M38 31V6H24M30 6v6" />
        </svg>
      );
    case 'cap':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M3 18 24 8l21 10-21 10zM12 23v11c6 6 18 6 24 0V23M45 18v13" />
        </svg>
      );
    case 'tower':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M24 19 14 43M24 19l10 24M18 33h12M20.5 27h7M15 8a13 13 0 0 0 0 15M33 8a13 13 0 0 1 0 15M8 4a22 22 0 0 0 0 23M40 4a22 22 0 0 1 0 23" />
          <circle cx="24" cy="15.5" r="3" />
        </svg>
      );
    case 'gate':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M4 10h8c8 0 8 14 16 14h15M4 24h24M4 38h8c8 0 8-14 16-14M36 17l7 7-7 7" />
        </svg>
      );
    case 'plant':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M9 19c0-12 18-12 18 0v13c0 10-18 10-18 0zM18 10V4h20v13M38 25v18M13 43h30M27 30h11M9 24h18" />
          <circle cx="38" cy="21" r="4" />
        </svg>
      );
    case 'atom':
      return (
        <svg className="ic" viewBox="0 0 48 48" aria-hidden="true">
          <path d="m24 5 16 9.5v19L24 43 8 33.5v-19zM24 24v19M24 24 8 14.5M24 24l16-9.5" />
          <circle cx="24" cy="24" r="4" fill="currentColor" />
        </svg>
      );
  }
}

export function ArrowGoIcon() {
  return (
    <svg className="ic go" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M6 24h34M27 10l14 14-14 14" strokeWidth="4" />
    </svg>
  );
}

export function LeafPassIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m3 8.5 3.5 3.5L13 4.5" />
    </svg>
  );
}

export function LeafFailIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m4 4 8 8M12 4l-8 8" />
    </svg>
  );
}
