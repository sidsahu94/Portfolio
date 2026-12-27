import React from 'react';

export default function PaintControlTray({
  progress = [0, 0],
  paused,
  speed,
  soundOn,
  onTogglePause,
  onCycleSpeed,
  onToggleSound,
  onReplay,
  onToggleFullscreen,
}) {
  const [done, total] = progress;
  const speedLabel = speed === 0.5 ? '½×' : `${speed}×`;

  return (
    <div
      className="fixed right-3 bottom-3 sm:right-5 sm:bottom-5 z-40 flex items-center gap-0.5 bg-[#09132e] text-[#ede9df] border border-[#c9a227]/35 rounded-sm p-1 text-xs font-medium select-none"
      role="toolbar"
      aria-label="Painting controls"
      data-interactive="true"
    >
      <span
        className="hidden sm:inline-block px-2 text-[11px] font-mono text-[#c9a227] tabular-nums border-r border-[#c9a227]/20"
        title="Painted elements progress"
      >
        {done}/{total}
      </span>
      <button
        type="button"
        onClick={onTogglePause}
        aria-label={paused ? 'Resume painting (Space)' : 'Pause painting (Space)'}
        aria-pressed={paused}
        className="px-2.5 py-1.5 rounded-sm hover:bg-[#0d1c45] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227] transition-colors"
      >
        {paused ? 'Resume' : 'Pause'}
      </button>
      <button
        type="button"
        onClick={onCycleSpeed}
        aria-label={`Change painting speed (current ${speedLabel})`}
        className="px-2 py-1.5 rounded-sm hover:bg-[#0d1c45] font-mono tabular-nums focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227] transition-colors"
      >
        {speedLabel}
      </button>
      <button
        type="button"
        onClick={onToggleSound}
        aria-label={soundOn ? 'Mute brush sound (M)' : 'Enable brush sound (M)'}
        aria-pressed={soundOn}
        className={`px-2 py-1.5 rounded-sm hover:bg-[#0d1c45] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227] transition-colors ${
          soundOn ? 'text-[#c9a227]' : 'text-[#ede9df]/75'
        }`}
      >
        {soundOn ? 'Sound' : 'Muted'}
      </button>
      <button
        type="button"
        onClick={onReplay}
        aria-label="Replay painting from blank canvas (R)"
        className="px-2 py-1.5 rounded-sm hover:bg-[#0d1c45] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227] transition-colors"
      >
        Replay
      </button>
      <button
        type="button"
        onClick={onToggleFullscreen}
        aria-label="Toggle fullscreen (F)"
        className="hidden sm:inline-block px-2 py-1.5 rounded-sm hover:bg-[#0d1c45] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#c9a227] transition-colors"
      >
        Full
      </button>
    </div>
  );
}
