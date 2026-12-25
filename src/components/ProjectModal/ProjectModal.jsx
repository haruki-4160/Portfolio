import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, Shield, Layers, Code2 } from 'lucide-react';
import TechIcon from '../TechIcon/TechIcon';
import { Reticles } from '../Signature/SignatureCard';
import { LANG_COLOR_MAP } from '../../data/portfolioData';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const tags = project.tags || project.stack || [];
  const features = project.features || [
    'Modular system architecture and clean separation of concerns',
    'Optimized execution and reliable error handling',
    'Built for responsive, modern developer environments',
  ];
  const langColor = LANG_COLOR_MAP[project.language] || 'var(--sig-accent)';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Scrim Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#08080C]/80 backdrop-blur-sm"
        />

        {/* Dossier Modal Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 16 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="relative sig-card sig-top-hairline w-full max-w-2xl my-auto z-10 max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pointer-events-none absolute inset-0 sig-dot-grid opacity-55" aria-hidden="true" />
          <Reticles pad={10} len={9} />

          {/* Terminal Window Bar */}
          <div className="relative z-[1] flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-[var(--sig-divider)] bg-[var(--sig-surface)]">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--sig-accent)] opacity-90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--sig-muted)] opacity-50" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--sig-border)]" />
              </div>
              <span className="text-[11px] text-[var(--sig-muted)] truncate">
                project_dossier.yml
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-[7px] border border-[var(--sig-border)] bg-[var(--sig-bg)] text-[var(--sig-muted)] hover:text-[var(--sig-text)] hover:border-[var(--sig-accent)] transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="relative z-[1] p-6 sm:p-8 space-y-6 overflow-y-auto">
            {/* Title & Badges */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {project.code && (
                  <span className="sig-chip px-2 py-0.5 text-[10px]">
                    {project.code}
                  </span>
                )}
                <span className="sig-status-pill px-2.5 py-0.5 text-[10px] tracking-[0.08em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--sig-status-dot)] sig-pulse" />
                  {project.badge || project.type || 'FEATURED SYSTEM'}
                </span>
                {project.language && (
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--sig-muted)] ml-1">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: langColor }} />
                    {project.language}
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sig-text)] tracking-tight">
                {project.title || project.name}
              </h2>
            </div>

            {/* Optional Preview Banner */}
            {project.image && (
              <div className="relative h-40 sm:h-48 w-full rounded-[10px] overflow-hidden border border-[var(--sig-border)] bg-[var(--sig-surface)]">
                <img
                  src={project.image}
                  alt={project.title || project.name}
                  className="w-full h-full object-cover opacity-75 grayscale-[35%] contrast-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(113,81,206,0.22) 0%, transparent 60%, rgba(14,14,20,0.6) 100%)',
                  }}
                />
              </div>
            )}

            {/* Overview */}
            <div className="space-y-2">
              <h4 className="text-[11px] font-bold tracking-[0.12em] text-[var(--sig-accent)] uppercase flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>01 // Overview & Architecture</span>
              </h4>
              <p className="text-xs sm:text-sm text-[var(--sig-muted)] leading-relaxed whitespace-pre-line">
                {project.fullDescription || project.description}
              </p>
            </div>

            {/* Features */}
            <div className="space-y-3">
              <h4 className="text-[11px] font-bold tracking-[0.12em] text-[var(--sig-accent)] uppercase flex items-center gap-2">
                <Shield className="w-3.5 h-3.5" />
                <span>02 // Capabilities</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {features.map((feat, i) => (
                  <div
                    key={i}
                    className="sig-surface p-3 flex items-start gap-2.5 text-xs text-[var(--sig-text)] leading-relaxed"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--sig-accent)] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack Tags */}
            {tags.length > 0 && (
              <div className="space-y-2.5">
                <h4 className="text-[11px] font-bold tracking-[0.12em] text-[var(--sig-muted)] uppercase flex items-center gap-2">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Stack & Tags</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span key={tag} className="sig-chip px-2.5 py-1 text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--sig-divider)]">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sig-btn-ghost flex-1 min-w-[150px] py-2.5 px-4 text-xs"
                >
                  <TechIcon name="GitHub" className="w-4 h-4" />
                  <span>View Repository</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sig-btn-primary flex-1 min-w-[150px] py-2.5 px-4 text-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Site</span>
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
