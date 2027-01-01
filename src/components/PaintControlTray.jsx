import React from 'react';

export default function PaintControlTray({
  progress = [0, 0],
  paused,
  speed,
  soundOn,
  hidden = false,
  onTogglePause,
  onCycleSpeed,
  onToggleSound,
  onReplay,
  onToggleFullscreen,
}) {
  const [done, total] = progress;
  const speedLabel = speed === 0.5 ? '½×' : `${speed}×`;

  if (hidden) return null;

  return (
    <div
      className="fixed right-3 sm:right-5 z-40 flex items-center gap-0.5 bg-[#FFFEFB]/95 text-[#171817] border border-[#DAD5CA] rounded-[2px] px-1 py-1 text-xs font-medium select-none"
      style={{ bottom: 'calc(0.75rem + env(safe-area-inset-bottom, 0px))' }}
      role="toolbar"
      aria-label="Painting controls"
      data-interactive="true"
    >
      <span
        className="hidden sm:inline-block px-2 text-[11px] font-mono text-[#315C9B] tabular-nums border-r border-[#DAD5CA]"
        title="Painted elements progress"
      >
        {done}/{total}
      </span>
      <button
        type="button"
        onClick={onTogglePause}
        aria-label={paused ? 'Resume painting (Space)' : 'Pause painting (Space)'}
        aria-pressed={paused}
        className="px-2 py-1 rounded-[2px] hover:bg-[#EAE5DA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#315C9B] transition-colors"
      >
        {paused ? 'Resume' : 'Pause'}
      </button>
      <button
        type="button"
        onClick={onCycleSpeed}
        aria-label={`Change painting speed (current ${speedLabel})`}
        className="px-2 py-1 rounded-[2px] hover:bg-[#EAE5DA] font-mono tabular-nums focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#315C9B] transition-colors"
      >
        {speedLabel}
      </button>
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={soundOn ? 'Mute brush sound (M)' : 'Enable brush sound (M)'}
        aria-pressed={soundOn}
        className={`px-2 py-1 rounded-[2px] hover:bg-[#EAE5DA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#315C9B] transition-colors ${
          soundOn ? 'text-[#D65A3B] font-semibold' : 'text-[#52504A]'
        }`}
      >
        {soundOn ? 'Sound' : 'Muted'}
      </button>
      <button
        type="button"
        onClick={onReplay}
        aria-label="Replay painting from blank canvas (R)"
        className="px-2 py-1 rounded-[2px] hover:bg-[#EAE5DA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#315C9B] transition-colors"
      >
        Replay
      </button>
      <button
        type="button"
        onClick={onToggleFullscreen}
        aria-label="Toggle fullscreen (F)"
        className="hidden sm:inline-block px-2 py-1 rounded-[2px] hover:bg-[#EAE5DA] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#315C9B] transition-colors"
      >
        Full
      </button>
    </div>
  );
}
