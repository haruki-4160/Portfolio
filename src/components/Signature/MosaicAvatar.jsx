import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';

const DUOTONE = {
  light: {
    low: [24, 21, 38],
    mid: [130, 128, 152],
    high: [232, 230, 244],
  },
  dark: {
    low: [22, 19, 34],
    mid: [132, 130, 156],
    high: [236, 234, 250],
  },
};

function lerp(a, b, p) {
  return Math.round(a + (b - a) * p);
}

function duotoneRgb(lum, palette) {
  const c = Math.max(0, Math.min(1, lum));
  const [a, b, p] = c < 0.5
    ? [palette.low, palette.mid, c * 2]
    : [palette.mid, palette.high, (c - 0.5) * 2];
  return `rgb(${lerp(a[0], b[0], p)}, ${lerp(a[1], b[1], p)}, ${lerp(a[2], b[2], p)})`;
}

export default function MosaicAvatar({
  src = '/haruki-photo.jpg',
  alt = 'Haruki portrait mosaic',
  size = 280,
  grid = 44,
  contrast = 1.18,
  className = '',
}) {
  const canvasRef = useRef(null);
  const { isDark } = useTheme();
  const lumRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const drawFromLums = (lums) => {
      ctx.clearRect(0, 0, size, size);
      const cell = size / grid;
      const dot = cell * 0.88;
      const radius = 1.25;
      const palette = isDark ? DUOTONE.dark : DUOTONE.light;

      for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
          const dx = x + 0.5 - grid / 2;
          const dy = y + 0.5 - grid / 2;
          if (dx * dx + dy * dy > (grid / 2) * (grid / 2)) continue;
          const lum = lums[y * grid + x];
          ctx.fillStyle = duotoneRgb(lum, palette);

          const px = x * cell;
          const py = y * cell;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(px, py, dot, dot, radius);
          } else {
            ctx.rect(px, py, dot, dot);
          }
          ctx.fill();
        }
      }
    };

    if (lumRef.current) {
      drawFromLums(lumRef.current);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const off = document.createElement('canvas');
      off.width = grid;
      off.height = grid;
      const octx = off.getContext('2d');

      // Cover crop centered
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      octx.drawImage(img, sx, sy, minSide, minSide, 0, 0, grid, grid);

      const data = octx.getImageData(0, 0, grid, grid).data;
      const lums = new Float32Array(grid * grid);
      for (let i = 0; i < grid * grid; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        let v = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        v = (v - 0.5) * contrast + 0.5;
        lums[i] = Math.max(0, Math.min(1, v));
      }
      lumRef.current = lums;
      drawFromLums(lums);
    };
    img.onerror = () => {
      // Graceful procedural mosaic fallback
      const lums = new Float32Array(grid * grid);
      for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
          lums[y * grid + x] = 0.3 + (((x * 7 + y * 13) % 90) / 140);
        }
      }
      lumRef.current = lums;
      drawFromLums(lums);
    };
    img.src = src;
  }, [src, size, grid, contrast, isDark]);

  const outer = size + 36;
  const c = outer / 2;
  const innerR = size / 2 + 2;
  const dashR = size / 2 + 10;
  const tickR = size / 2 + 16;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: outer, height: outer }}
    >
      {/* Ambient lavender halo */}
      <div
        className="pointer-events-none absolute inset-[-20%] rounded-full blur-3xl"
        style={{
          background: 'radial-gradient(circle, var(--sig-accent) 0%, transparent 65%)',
          opacity: isDark ? 0.24 : 0.14,
        }}
        aria-hidden="true"
      />

      {/* Orbital frame SVG */}
      <svg
        viewBox={`0 0 ${outer} ${outer}`}
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <circle cx={c} cy={c} r={innerR} fill="none" stroke="var(--sig-border)" strokeWidth="1" />
        <circle
          cx={c}
          cy={c}
          r={dashR}
          fill="none"
          stroke="var(--sig-accent-ring)"
          strokeWidth="1.4"
          strokeDasharray="3 7"
          opacity="0.85"
        />
        <g stroke="var(--sig-accent)" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
          <line x1={c} y1={c - tickR} x2={c} y2={c - tickR - 6} />
          <line x1={c} y1={c + tickR} x2={c} y2={c + tickR + 6} />
          <line x1={c - tickR} y1={c} x2={c - tickR - 6} y2={c} />
          <line x1={c + tickR} y1={c} x2={c + tickR + 6} y2={c} />
        </g>
        <g className="sig-orbit" style={{ transformOrigin: `${c}px ${c}px` }}>
          <circle cx={c} cy={c - dashR} r="3.8" fill="var(--sig-accent)" />
          <circle cx={c} cy={c + dashR} r="2.6" fill="var(--sig-muted)" />
        </g>
      </svg>

      {/* Duotone mosaic portrait canvas */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="relative z-[1] rounded-full"
        style={{ width: size, height: size }}
      />
    </div>
  );
}
