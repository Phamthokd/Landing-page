import type { IconKey } from '@/types/content';

export function BrandLogo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="5" fill="#dfc492" />
      <path
        d="M10 30V10l20 20V10"
        fill="none"
        stroke="#111315"
        strokeWidth="5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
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
