import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import './AppleDock.css';
import { Home, FolderGit2, User, Mail } from 'lucide-react';
import { soundFx } from '../../utils/soundEffects';

function DockIcon({ mouseX, item, activeTab, onSelect }) {
  const ref = useRef(null);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-110, 0, 110], [64, 82, 64]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 240, damping: 18 });

  const isActive = activeTab === item.id;

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    soundFx.playTap();
    if (onSelect) onSelect(item.id);
  };

  return (
    <motion.button
      ref={ref}
      style={{ width }}
      whileTap={{ scale: 0.94 }}
      onClick={handleClick}
      onMouseEnter={() => soundFx.playHover()}
      className={`dock-item group ${isActive ? 'active' : ''}`}
      title={item.label}
      type="button"
    >
      <item.icon className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
      <span className="hidden sm:block text-[10px] tracking-[0.06em] font-mono uppercase">
        {item.label}
      </span>
      {isActive && <span className="dock-active-dot" />}
    </motion.button>
  );
}

export default function AppleDock({ activeTab, onNavigate, onTabChange }) {
  const mouseX = useMotionValue(Infinity);
  const handleSelect = onNavigate || onTabChange;

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Work', icon: FolderGit2 },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Link', icon: Mail },
  ];

  return (
    <nav className="apple-dock-nav" aria-label="Main Navigation">
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        className="apple-dock-menu"
      >
        {navItems.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            activeTab={activeTab}
            onSelect={handleSelect}
          />
        ))}
      </motion.div>
    </nav>
  );
}
