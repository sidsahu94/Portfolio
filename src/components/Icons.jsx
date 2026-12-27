import React from 'react';

/* Bespoke architectural dual-tone SVG icons with hover-reactive geometry */

export function IconArrowUpRight({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M6.5 17.5L17.5 6.5" />
      <path d="M9 6.5h8.5V15" />
      <rect x="3" y="18.5" width="2.5" height="2.5" fill="currentColor" stroke="none" opacity="0.55" />
    </svg>
  );
}

export function IconDownload({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="square" strokeLinejoin="miter" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M12 3v12" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M4 17v3.5h16V17" opacity="0.9" />
      <path d="M7 20.5h10" strokeWidth="2.4" opacity="0.35" />
    </svg>
  );
}

export function IconMenu({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="M4 7h16" />
      <path d="M8 12h12" />
      <path d="M4 17h16" />
    </svg>
  );
}

export function IconClose({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="square" className={className} aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </svg>
  );
}

export function IconExternal({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="square" strokeLinejoin="miter" className={`icon-vfx ${className}`} aria-hidden="true">
      <path d="M14 4h6v6" />
      <path d="M10.5 13.5L20 4" />
      <path d="M19.5 13.5v6h-15v-15h6" opacity="0.85" />
    </svg>
  );
}

export function IconPrint({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d="M6 9V3h12v6" />
      <path d="M6 18H4v-8h16v8h-2" />
      <path d="M6 14h12v7H6z" />
      <rect x="8.5" y="16.5" width="7" height="1.5" fill="currentColor" stroke="none" opacity="0.45" />
    </svg>
  );
}

/* Domain project icons */
export function IconTrade({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter" className={className} aria-hidden="true">
      <path d="M3 19.5h18" opacity="0.45" />
      <path d="M6 15V9" />
      <rect x="4.5" y="11" width="3" height="3" fill="currentColor" opacity="0.3" stroke="none" />
      <path d="M11 16V6" />
      <rect x="9.5" y="8" width="3" height="6" fill="currentColor" opacity="0.55" stroke="none" />
      <path d="M16 14V8" />
      <path d="M20 11V4.5" />
      <path d="M4.5 14L10 9l4.5 3.5L20 5" strokeWidth="1.5" />
    </svg>
  );
}

export function IconNetwork({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.22" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="12" cy="20" r="2" />
      <path d="M7 7.5l3 2.5M17 7.5l-3 2.5M12 15v3" opacity="0.85" />
    </svg>
  );
}

export function IconLedger({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
      <rect x="4" y="3.5" width="16" height="17" fill="currentColor" fillOpacity="0.1" />
      <path d="M8 8h8M8 12h8M8 16h5" />
      <path d="M15.5 15l1.5 1.5 2.5-2.5" strokeWidth="1.9" />
    </svg>
  );
}

export function IconChain({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
      <polygon points="12,3 19,7 19,15 12,19 5,15 5,7" fill="currentColor" fillOpacity="0.12" />
      <path d="M12 3v16M5 7l7 4 7-4" opacity="0.7" />
    </svg>
  );
}

export function IconLayers({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
      <polygon points="12,4 21,9 12,14 3,9" fill="currentColor" fillOpacity="0.2" />
      <path d="M3 13.5L12 18.5l9-5" opacity="0.85" />
      <path d="M3 17.5L12 22l9-4.5" opacity="0.45" />
    </svg>
  );
}

export function IconFeed({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" className={className} aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="16" fill="currentColor" fillOpacity="0.1" />
      <rect x="6.5" y="7" width="6" height="4.5" fill="currentColor" fillOpacity="0.35" stroke="none" />
      <path d="M14.5 7.5h3M14.5 10.5h3M6.5 14.5h11M6.5 17.5h8" />
    </svg>
  );
}
