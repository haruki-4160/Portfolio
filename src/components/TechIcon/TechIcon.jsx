import React from 'react';
import iconPaths from '../../data/techIconPaths.json';

const STACK_ICON_MAP = {
  Python: 'siPython',
  TypeScript: 'siTypescript',
  JavaScript: 'siJavascript',
  React: 'siReact',
  'Node.js': 'siNodedotjs',
  MongoDB: 'siMongodb',
  MySQL: 'siMysql',
  HTML5: 'siHtml5',
  CSS3: 'siCss',
  Linux: 'siLinux',
  Git: 'siGit',
  GitHub: 'siGithub',
  'Discord.py': 'siDiscord',
  Discord: 'siDiscord',
  Vercel: 'siVercel',
  Shell: 'siGnubash',
  LinkedIn: 'siLinkedin',
  Instagram: 'siInstagram',
  Email: 'siGmail',
};

const VS_CODE_PATH =
  'M17.583 2.043a1.5 1.5 0 0 0-1.061.44L8.69 10.314 4.21 6.91a1.05 1.05 0 0 0-1.34.09L1.6 8.15a1.05 1.05 0 0 0 0 1.55L5.22 12l-3.62 2.3a1.05 1.05 0 0 0 0 1.55l1.27 1.15a1.05 1.05 0 0 0 1.34.09l4.48-3.404 7.832 7.831a1.5 1.5 0 0 0 1.716.292l3.46-1.664A1.5 1.5 0 0 0 22.5 18.74V5.26a1.5 1.5 0 0 0-.802-1.326l-3.46-1.664a1.5 1.5 0 0 0-.655-.227zM17 7.12v9.76L11.12 12 17 7.12z';

export default function TechIcon({ name, className = 'w-5 h-5' }) {
  const key = STACK_ICON_MAP[name];
  const path = key ? iconPaths[key] : null;

  if (path) {
    const scaleClass = name === 'MySQL' ? 'scale-125' : '';
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${className} ${scaleClass}`}
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    );
  }

  if (name === 'VS Code') {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d={VS_CODE_PATH} />
      </svg>
    );
  }

  if (name === 'LinkedIn' || name === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" />
        <text x="12" y="16" textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" stroke="none">in</text>
      </svg>
    );
  }

  if (name === 'Email' || name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className={className} aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M4 6.5l8 6 8-6" />
      </svg>
    );
  }

  return (
    <span className={`font-mono font-bold text-xs leading-none ${className}`}>&gt;_</span>
  );
}
