import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--sig-accent-soft), var(--sig-accent))',
      }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-50"
    />
  );
}
