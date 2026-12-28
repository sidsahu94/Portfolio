import React from 'react';

/*
 * Bespoke architectural SVG schematic artwork per project.
 * Rendered crisply in royal blue (#060c1d / #09132e / #355cc2) and brushed gold (#c9a227).
 * Zero fabricated screenshots, zero external image dependencies, razor-sharp at every DPR.
 */
export default function ProjectArtwork({ projectId, className = '' }) {
  switch (projectId) {
    case 'sid-algo':
      return (
        <svg viewBox="0 0 480 260" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="260" fill="#060c1d" />
          {/* Subtle terminal grid */}
          {[40, 85, 130, 175, 220].map((y) => (
            <line key={y} x1="24" y1={y} x2="456" y2={y} stroke="#18347a" strokeWidth="1" strokeDasharray="3 5" opacity="0.55" />
          ))}
          {[80, 160, 240, 320, 400].map((x) => (
            <line key={x} x1={x} y1="24" x2={x} y2="236" stroke="#18347a" strokeWidth="1" opacity="0.25" />
          ))}
          {/* Candlesticks */}
          {[
            [60, 155, 195, 168, 188, false],
            [92, 135, 180, 148, 174, true],
            [124, 140, 192, 150, 178, false],
            [156, 118, 170, 128, 158, true],
            [188, 102, 154, 114, 142, true],
            [220, 115, 160, 124, 149, false],
            [252, 88, 142, 100, 132, true],
            [284, 72, 126, 86, 116, true],
            [316, 84, 134, 96, 120, false],
            [348, 56, 114, 68, 102, true],
            [380, 48, 102, 60, 90, true],
            [412, 62, 118, 72, 96, false],
          ].map(([x, hi, lo, top, bot, up]) => (
            <g key={x}>
              <line x1={x} y1={hi} x2={x} y2={lo} stroke={up ? '#c9a227' : '#355cc2'} strokeWidth="1.5" />
              <rect
                x={x - 7}
                y={top}
                width="14"
                height={Math.max(8, bot - top)}
                fill={up ? '#c9a227' : '#0d1c45'}
                stroke={up ? '#c9a227' : '#355cc2'}
                strokeWidth="1.2"
                fillOpacity={up ? '0.82' : '0.9'}
              />
            </g>
          ))}
          {/* Signal spline */}
          <path
            d="M44 184 C96 168, 132 150, 188 128 C244 106, 286 96, 348 74 C386 62, 422 68, 444 58"
            stroke="#ede9df"
            strokeWidth="1.75"
            opacity="0.85"
          />
          <circle cx="380" cy="66" r="4.5" fill="#c9a227" />
          <circle cx="380" cy="66" r="10" stroke="#c9a227" strokeWidth="1" opacity="0.45" />
          {/* Header ticks */}
          <text x="28" y="32" fill="#c9a227" fontSize="10" fontFamily="monospace" letterSpacing="2">SID.ALGO // TERMINAL</text>
          <text x="380" y="32" fill="#ede9df" fontSize="10" fontFamily="monospace" opacity="0.6">EXEC.UI</text>
        </svg>
      );

    case 'infinite-heroes':
      return (
        <svg viewBox="0 0 480 260" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="260" fill="#060c1d" />
          {/* Perspective horizon rings */}
          <circle cx="240" cy="130" r="96" stroke="#18347a" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="240" cy="130" r="68" stroke="#355cc2" strokeWidth="1.2" opacity="0.7" />
          <circle cx="240" cy="130" r="42" stroke="#c9a227" strokeWidth="1.5" opacity="0.85" />
          {/* Stacked parallax cards */}
          <polygon points="150,72 330,52 330,192 150,212" fill="#09132e" stroke="#355cc2" strokeWidth="1.2" opacity="0.65" />
          <polygon points="175,62 305,76 305,198 175,184" fill="#0d1c45" stroke="#c9a227" strokeWidth="1.3" opacity="0.85" />
          {/* Center infinity monogram */}
          <path
            d="M196 130 C196 108, 224 108, 240 130 C256 152, 284 152, 284 130 C284 108, 256 108, 240 130 C224 152, 196 152, 196 130 Z"
            stroke="#c9a227"
            strokeWidth="2.5"
            fill="none"
          />
          <line x1="36" y1="130" x2="132" y2="130" stroke="#c9a227" strokeWidth="1" opacity="0.4" />
          <line x1="348" y1="130" x2="444" y2="130" stroke="#c9a227" strokeWidth="1" opacity="0.4" />
          <text x="28" y="32" fill="#c9a227" fontSize="10" fontFamily="monospace" letterSpacing="2">INFINITE.HEROES // WEB</text>
        </svg>
      );

    case 'socialverse':
      return (
        <svg viewBox="0 0 480 260" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="260" fill="#060c1d" />
          {/* Distributed mesh connections */}
          {[
            [110, 82, 240, 128],
            [370, 82, 240, 128],
            [110, 184, 240, 128],
            [370, 184, 240, 128],
            [110, 82, 110, 184],
            [370, 82, 370, 184],
            [110, 82, 370, 82],
            [110, 184, 370, 184],
          ].map(([x1, y1, x2, y2], idx) => (
            <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke={idx < 4 ? '#c9a227' : '#355cc2'} strokeWidth={idx < 4 ? '1.5' : '1'} opacity={idx < 4 ? '0.68' : '0.45'} />
          ))}
          {/* Edge nodes */}
          {[
            [110, 82, 'API'],
            [370, 82, 'RTC'],
            [110, 184, 'WS'],
            [370, 184, 'DB'],
          ].map(([cx, cy, label]) => (
            <g key={label}>
              <rect x={cx - 26} y={cy - 18} width="52" height="36" fill="#09132e" stroke="#355cc2" strokeWidth="1.4" />
              <text x={cx} y={cy + 4} textAnchor="middle" fill="#ede9df" fontSize="11" fontFamily="monospace">{label}</text>
            </g>
          ))}
          {/* Redis hub */}
          <polygon points="240,86 278,108 278,150 240,172 202,150 202,108" fill="#0d1c45" stroke="#c9a227" strokeWidth="2" />
          <text x="240" y="126" textAnchor="middle" fill="#c9a227" fontSize="10" fontFamily="monospace">REDIS</text>
          <text x="240" y="140" textAnchor="middle" fill="#ede9df" fontSize="9" fontFamily="monospace" opacity="0.75">PUB/SUB</text>
          <text x="28" y="32" fill="#c9a227" fontSize="10" fontFamily="monospace" letterSpacing="2">SOCIALVERSE // MESH</text>
        </svg>
      );

    case 'bill-executive':
      return (
        <svg viewBox="0 0 480 260" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="260" fill="#060c1d" />
          {/* Architectural invoice sheet */}
          <rect x="64" y="42" width="212" height="178" fill="#09132e" stroke="#c9a227" strokeWidth="1.4" />
          <line x1="84" y1="70" x2="180" y2="70" stroke="#c9a227" strokeWidth="2.4" />
          <line x1="84" y1="96" x2="256" y2="96" stroke="#355cc2" strokeWidth="1" opacity="0.6" />
          {[116, 136, 156, 176].map((y, i) => (
            <g key={y}>
              <line x1="84" y1={y} x2={i === 3 ? '170' : '216'} y2={y} stroke="#ede9df" strokeWidth="2" opacity={i === 3 ? '0.85' : '0.45'} />
              <line x1="230" y1={y} x2="256" y2={y} stroke="#c9a227" strokeWidth="2" opacity="0.85" />
            </g>
          ))}
          {/* Revenue bar panel */}
          <rect x="298" y="70" width="122" height="150" fill="#0d1c45" stroke="#355cc2" strokeWidth="1.2" />
          {[
            [316, 158, 42],
            [344, 132, 68],
            [372, 112, 88],
            [400, 92, 108],
          ].map(([x, y, h], i) => (
            <rect key={x} x={x} y={y} width="14" height={h} fill={i === 3 ? '#c9a227' : '#355cc2'} opacity={i === 3 ? '0.95' : '0.65'} />
          ))}
          <text x="28" y="28" fill="#c9a227" fontSize="10" fontFamily="monospace" letterSpacing="2">BILL.EXECUTIVE // LEDGER</text>
        </svg>
      );

    case 'blockchain-voting':
    default:
      return (
        <svg viewBox="0 0 480 260" fill="none" className={`w-full h-full ${className}`} aria-hidden="true">
          <rect width="480" height="260" fill="#060c1d" />
          {/* Linked chain blocks */}
          {[92, 240, 388].map((cx, idx) => (
            <g key={cx}>
              {idx < 2 && (
                <line x1={cx + 42} y1="130" x2={cx + 106} y2="130" stroke="#c9a227" strokeWidth="2" strokeDasharray="5 4" />
              )}
              <polygon
                points={`${cx},78 ${cx + 44},104 ${cx + 44},156 ${cx},182 ${cx - 44},156 ${cx - 44},104`}
                fill={idx === 1 ? '#0d1c45' : '#09132e'}
                stroke={idx === 1 ? '#c9a227' : '#355cc2'}
                strokeWidth="1.8"
              />
              <polygon
                points={`${cx},94 ${cx + 28},110 ${cx + 28},150 ${cx},166 ${cx - 28},150 ${cx - 28},110`}
                stroke="#c9a227"
                strokeWidth="1"
                opacity="0.45"
              />
              <text x={cx} y="134" textAnchor="middle" fill={idx === 1 ? '#c9a227' : '#ede9df'} fontSize="10" fontFamily="monospace">
                {`BLK 0${idx + 1}`}
              </text>
            </g>
          ))}
          <text x="28" y="32" fill="#c9a227" fontSize="10" fontFamily="monospace" letterSpacing="2">BLOCKCHAIN.VOTING // SOLIDITY</text>
        </svg>
      );
  }
}
