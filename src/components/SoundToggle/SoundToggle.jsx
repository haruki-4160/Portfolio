import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundFx } from '../../utils/soundEffects';

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(soundFx.isEnabled());

  const handleToggle = () => {
    const newState = soundFx.toggleSound();
    setEnabled(newState);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`px-2.5 py-1.5 rounded-[9px] text-[11px] font-mono font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer border ${
        enabled
          ? 'bg-[var(--sig-chip-bg)] text-[var(--sig-chip-text)] border-[var(--sig-chip-border)]'
          : 'bg-[var(--sig-surface)] text-[var(--sig-muted)] border-[var(--sig-border)] hover:text-[var(--sig-text)]'
      }`}
      title={enabled ? 'Tactile UI Sounds: ON' : 'Tactile UI Sounds: OFF'}
    >
      {enabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
      <span className="hidden sm:inline">{enabled ? 'SFX ON' : 'SFX OFF'}</span>
    </button>
  );
}
