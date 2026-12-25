import React from 'react';

export default function BackgroundGrid() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle architectural dot-grid over the outer canvas */}
      <div className="absolute inset-0 sig-dot-grid opacity-55" />

      {/* Restrained ambient top lavender wash */}
      <div
        className="absolute -top-48 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(ellipse, var(--sig-accent) 0%, transparent 70%)',
          opacity: 'var(--sig-glow-opacity)',
        }}
      />
    </div>
  );
}
