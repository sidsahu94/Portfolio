import React from 'react';

/* Crisp rounded-stroke dual-tone SVG icons */

export function IconArrowUpRight({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M7 17L17 7" />
      <path d="M8.5 7H17v8.5" />
    </svg>
  );
}

export function IconDownload({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M12 4v11" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M5 19.5h14" />
    </svg>
  );
}

export function IconMenu({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M7 12h13" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function IconExternal({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10.5 13.5L20 4" />
      <path d="M19 14v3.5a2.5 2.5 0 0 1-2.5 2.5h-10A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5H10" />
    </svg>
  );
}

export function IconPrint({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 9V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5" />
      <path d="M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" />
      <rect x="7" y="13.5" width="10" height="7" rx="1.5" />
    </svg>
  );
}

/* Domain project icons (rounded, expressive, dual-tone) */
export function IconTrade({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 19.5h18" opacity="0.45" />
      <path d="M6.5 16v-5" />
      <rect x="5" y="11" width="3" height="3.5" rx="0.8" fill="currentColor" fillOpacity="0.28" stroke="none" />
      <path d="M12 16.5V7" />
      <rect x="10.5" y="8" width="3" height="6" rx="0.8" fill="currentColor" fillOpacity="0.4" stroke="none" />
      <path d="M17.5 14V5.5" />
      <path d="M4.5 14.5l5.5-5 4 3 6-6.5" strokeWidth="2" />
    </svg>
  );
}

export function IconNetwork({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" fill="currentColor" fillOpacity="0.25" />
      <circle cx="5" cy="6" r="2.2" />
      <circle cx="19" cy="6" r="2.2" />
      <circle cx="12" cy="20" r="2.2" />
      <path d="M7 7.5l2.8 2.4M17 7.5l-2.8 2.4M12 15.2V18" />
    </svg>
  );
}

export function IconLedger({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="17" rx="3" fill="currentColor" fillOpacity="0.14" />
      <path d="M8 8.5h8M8 12.2h6.5M8 16h3.5" />
      <path d="M14.5 15.8l1.6 1.6 3-3.2" strokeWidth="2" />
    </svg>
  );
}

export function IconChain({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 2.8l7.5 4.3v8.6L12 20l-7.5-4.3V7.1L12 2.8z" fill="currentColor" fillOpacity="0.18" />
      <path d="M12 11.4V20M4.5 7.1L12 11.4l7.5-4.3" />
    </svg>
  );
}

export function IconLayers({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3.5l8.5 4.8L12 13.1 3.5 8.3 12 3.5z" fill="currentColor" fillOpacity="0.24" />
      <path d="M3.5 12.5L12 17.3l8.5-4.8" />
      <path d="M3.5 16.5L12 21.3l8.5-4.8" opacity="0.65" />
    </svg>
  );
}

export function IconFeed({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="16" rx="3" fill="currentColor" fillOpacity="0.14" />
      <rect x="6.5" y="7" width="6" height="4.8" rx="1.2" fill="currentColor" fillOpacity="0.35" stroke="none" />
      <path d="M14.8 7.8h2.7M14.8 11h2.7M6.5 14.8h11M6.5 17.5h7.5" />
    </svg>
  );
}
