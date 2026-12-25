import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import { soundFx } from '../../utils/soundEffects';

export default function ThemeSwitch() {
  const { isDark, setTheme } = useTheme();

  const handleSelect = (mode) => {
    if ((mode === 'dark') === isDark) return;
    soundFx.playSwitch(mode === 'dark');
    setTheme(mode);
  };

  return (
    <div
      className="inline-flex items-center p-1 rounded-[10px] border border-[var(--sig-border)] bg-[var(--sig-surface)] gap-1"
      role="group"
      aria-label="Theme Switch"
    >
      <button
        type="button"
        onClick={() => handleSelect('light')}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] text-[11px] font-mono font-semibold transition-all cursor-pointer ${
          !isDark
            ? 'bg-[var(--sig-accent-soft)] text-white shadow-sm'
            : 'text-[var(--sig-muted)] hover:text-[var(--sig-text)]'
        }`}
        title="Light theme"
      >
        <Sun className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Light</span>
      </button>
      <button
        type="button"
        onClick={() => handleSelect('dark')}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] text-[11px] font-mono font-semibold transition-all cursor-pointer ${
          isDark
            ? 'bg-[var(--sig-accent-soft)] text-white shadow-sm'
            : 'text-[var(--sig-muted)] hover:text-[var(--sig-text)]'
        }`}
        title="Dark theme"
      >
        <Moon className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Dark</span>
      </button>
    </div>
  );
}
