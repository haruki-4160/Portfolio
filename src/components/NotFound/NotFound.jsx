import React from 'react';
import { ShieldAlert, Home } from 'lucide-react';
import SignatureCard from '../Signature/SignatureCard';

export default function NotFound({ onReturnHome }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-6">
      <SignatureCard className="max-w-md w-full p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-[12px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="sig-chip px-2.5 py-0.5 text-[10px]">ERROR 404</span>
          <h2 className="text-2xl font-bold text-[var(--sig-text)]">Sector Not Found</h2>
          <p className="text-xs text-[var(--sig-muted)] leading-relaxed">
            The requested route or blueprint does not exist in this workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={onReturnHome}
          className="sig-btn-primary px-5 py-2.5 text-xs cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>Return Home</span>
        </button>
      </SignatureCard>
    </div>
  );
}
