import React from 'react';

export function Reticles({ pad = 10, len = 9, className = '' }) {
  const style = { color: 'var(--sig-reticle)' };
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-10 opacity-65 ${className}`}
      style={style}
      aria-hidden="true"
    >
      <span
        className="absolute border-t-[1.5px] border-l-[1.5px] rounded-tl-[2px] border-current"
        style={{ top: pad, left: pad, width: len, height: len }}
      />
      <span
        className="absolute border-t-[1.5px] border-r-[1.5px] rounded-tr-[2px] border-current"
        style={{ top: pad, right: pad, width: len, height: len }}
      />
      <span
        className="absolute border-b-[1.5px] border-l-[1.5px] rounded-bl-[2px] border-current"
        style={{ bottom: pad, left: pad, width: len, height: len }}
      />
      <span
        className="absolute border-b-[1.5px] border-r-[1.5px] rounded-br-[2px] border-current"
        style={{ bottom: pad, right: pad, width: len, height: len }}
      />
    </div>
  );
}

export function SectionEyebrow({ num, label, meta, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--sig-divider)] ${className}`}>
      <h2 className="font-mono text-sm sm:text-base font-bold tracking-[0.09em] text-[var(--sig-text)] flex items-center gap-2 uppercase">
        <span className="text-[var(--sig-accent)]">{num}</span>
        <span className="text-[var(--sig-muted)] font-normal">//</span>
        <span>{label}</span>
      </h2>
      {meta && (
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.1em] text-[var(--sig-muted)] uppercase">
          {meta}
        </span>
      )}
    </div>
  );
}

export default function SignatureCard({
  children,
  className = '',
  interactive = false,
  reticles = true,
  retPad = 10,
  retLen = 9,
  dotGrid = true,
  hairline = true,
  onClick,
  as: Component = 'div',
  ...props
}) {
  return (
    <Component
      onClick={onClick}
      className={`sig-card ${hairline ? 'sig-top-hairline' : ''} ${
        interactive ? 'sig-card-interactive cursor-pointer' : ''
      } ${className}`}
      {...props}
    >
      {dotGrid && (
        <div
          className="pointer-events-none absolute inset-0 sig-dot-grid opacity-65 z-0"
          aria-hidden="true"
        />
      )}
      {reticles && <Reticles pad={retPad} len={retLen} />}
      <div className="relative z-[1] h-full">{children}</div>
    </Component>
  );
}
