import React from 'react';

const GLYPHS = {
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
  C: ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
  D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
  I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
  J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
  M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
  Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
  Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
  Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
  ' ': ['00000', '00000', '00000', '00000', '00000', '00000', '00000'],
};

export default function DotMatrixWordmark({ text = 'HARUKI', className = '' }) {
  const upper = text.toUpperCase();
  const cell = 15;
  const gap = cell * 6.1;
  const height = cell * 7;
  const width = Math.max(100, upper.length * gap - cell * 1.1 + 32);

  const squares = [];
  let gx = 4;

  for (let ci = 0; ci < upper.length; ci++) {
    const ch = upper[ci];
    const rows = GLYPHS[ch] ?? GLYPHS[' '];
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 5; x++) {
        const on = rows[y][x] === '1';
        const dim = (Math.floor((gx + x * cell) / cell) + y * 3) % 5 > 2
          ? 'var(--sig-sq-0)'
          : 'var(--sig-sq-1)';
        squares.push({
          key: `${ci}-${x}-${y}`,
          x: gx + x * cell,
          y: y * cell,
          on,
          fill: on ? 'var(--sig-accent)' : dim,
          delay: ((gx - 4) / 280 + y * 0.035).toFixed(2),
        });
      }
    }
    gx += gap;
  }

  return (
    <div className={`relative w-full max-w-[600px] ${className}`} role="img" aria-label={text}>
      <svg
        viewBox={`0 -4 ${width} ${height + 8}`}
        className="w-full h-auto block overflow-visible"
      >
        <defs>
          <filter id="dm-glow" x="-20%" y="-30%" width="140%" height="160%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="dm-shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--sig-bg)" stopOpacity="0" />
            <stop offset="0.5" stopColor="var(--sig-accent)" stopOpacity="0.45" />
            <stop offset="1" stopColor="var(--sig-bg)" stopOpacity="0" />
          </linearGradient>
          <clipPath id="dm-clip">
            <rect x="0" y="-4" width={width} height={height + 8} rx="6" />
          </clipPath>
        </defs>

        <rect
          x="6"
          y="16"
          width={width - 44}
          height={height - 32}
          rx="18"
          fill="var(--sig-accent)"
          opacity="0.09"
          filter="url(#dm-glow)"
        />

        <g clipPath="url(#dm-clip)">
          {squares.map((sq) => (
            <rect
              key={sq.key}
              x={sq.x}
              y={sq.y}
              width={cell * 0.82}
              height={cell * 0.82}
              rx={cell * 0.2}
              fill={sq.fill}
              className={sq.on ? 'sig-pop' : ''}
              style={sq.on ? { animationDelay: `${sq.delay}s` } : undefined}
            />
          ))}

          <rect
            x={gx + 4}
            y="4"
            width="12"
            height={height - 12}
            rx="3"
            fill="var(--sig-accent)"
            className="sig-blink"
          />

          <rect
            x="-120"
            y="-8"
            width="150"
            height={height + 16}
            fill="url(#dm-shine)"
            className="sig-sweep"
          />
        </g>
      </svg>
    </div>
  );
}
