import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reticles } from '../Signature/SignatureCard';

export default function LoadingScreen({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1150);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(8px)', pointerEvents: 'none' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[var(--sig-canvas)] text-[var(--sig-text)] sig-dot-grid px-6"
        >
          <div className="relative sig-card sig-top-hairline w-full max-w-sm p-8 text-center space-y-5">
            <Reticles pad={10} len={8} />
            <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.18em] text-[var(--sig-muted)] uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--sig-accent)] sig-pulse" />
              <span>SYS // HARUKI-4160</span>
            </div>

            <div className="font-mono text-lg sm:text-xl font-bold tracking-[0.14em] flex items-center justify-center gap-1.5">
              <span className="text-[var(--sig-accent)]">$</span>
              <span>init haruki.sys</span>
              <span className="inline-block w-2.5 h-5 bg-[var(--sig-accent)] rounded-[2px] sig-blink" />
            </div>

            <div className="h-[3px] w-full rounded-full bg-[var(--sig-sq-0)] overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 0.95, ease: 'easeInOut' }}
                className="h-full rounded-full"
                style={{ backgroundColor: 'var(--sig-accent)' }}
              />
            </div>

            <div className="text-[11px] text-[var(--sig-muted)]">
              Loading modules & telemetry...
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
