/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        sig: {
          bg: 'var(--sig-bg)',
          canvas: 'var(--sig-canvas)',
          surface: 'var(--sig-surface)',
          panel: 'var(--sig-panel)',
          border: 'var(--sig-border)',
          divider: 'var(--sig-divider)',
          text: 'var(--sig-text)',
          muted: 'var(--sig-muted)',
          accent: 'var(--sig-accent)',
          accentSoft: 'var(--sig-accent-soft)',
          accentRing: 'var(--sig-accent-ring)',
          reticle: 'var(--sig-reticle)',
          chipBg: 'var(--sig-chip-bg)',
          chipBorder: 'var(--sig-chip-border)',
          chipText: 'var(--sig-chip-text)',
          statusBg: 'var(--sig-status-bg)',
          statusBorder: 'var(--sig-status-border)',
          statusText: 'var(--sig-status-text)',
          statusDot: 'var(--sig-status-dot)',
        }
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', '"SFMono-Regular"', 'Consolas', '"Liberation Mono"', 'Menlo', 'monospace'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
      },
      animation: {
        'sig-orbit': 'sigOrbit 24s linear infinite',
        'sig-blink': 'sigBlink 1.15s steps(1, end) infinite',
        'sig-pulse': 'sigPulse 4.5s ease-in-out infinite',
        'sig-wave': 'sigWave 2.6s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        sigOrbit: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        sigBlink: {
          '0%, 48%': { opacity: '1' },
          '50%, 100%': { opacity: '0.08' },
        },
        sigPulse: {
          '0%, 100%': { opacity: '0.95' },
          '50%': { opacity: '0.38' },
        },
        sigWave: {
          '0%, 100%': { transform: 'scaleY(0.35)', opacity: '0.48' },
          '50%': { transform: 'scaleY(1)', opacity: '1' },
        },
      }
    },
  },
  plugins: [],
}
