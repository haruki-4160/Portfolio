import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Headphones } from 'lucide-react';
import { portfolioData, LANG_COLOR_MAP } from '../data/portfolioData';
import SignatureCard, { SectionEyebrow } from '../components/Signature/SignatureCard';
import MosaicAvatar from '../components/Signature/MosaicAvatar';
import DotMatrixWordmark from '../components/Signature/DotMatrixWordmark';
import GitHubTelemetry from '../components/Signature/GitHubTelemetry';
import TechIcon from '../components/TechIcon/TechIcon';
import VinylMusicPlayer from '../components/VinylMusicPlayer/VinylMusicPlayer';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.1 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
};

export default function Home({ onNavigate, onSelectProject }) {
  const { profile, dossier, pillars, techStack, selectedWorks, spotlight } = portfolioData;

  return (
    <div className="space-y-4">
      {/* HERO SIGNATURE CARD */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <SignatureCard className="px-6 sm:px-10 pt-8 pb-6">
          {/* Top-right architectural tag */}
          <div className="flex items-center justify-between mb-4 sm:mb-2">
            <span className="text-[10px] tracking-[0.14em] text-[var(--sig-muted)] uppercase">
              PORTFOLIO // EDITION 2026
            </span>
            <span className="text-[10px] tracking-[0.14em] text-[var(--sig-muted)] uppercase">
              SYS // {profile.githubUsername.toUpperCase()}
            </span>
          </div>

          {/* Main Hero Split: Circular Mosaic Avatar + Dot-Matrix HARUKI */}
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-4">
            {/* Desktop Avatar */}
            <div className="hidden sm:flex shrink-0">
              <MosaicAvatar
                src={profile.photo}
                alt={`${profile.name} (${profile.alias})`}
                size={252}
                grid={44}
              />
            </div>
            {/* Mobile Avatar */}
            <div className="flex sm:hidden shrink-0">
              <MosaicAvatar
                src={profile.photo}
                alt={`${profile.name} (${profile.alias})`}
                size={196}
                grid={38}
              />
            </div>

            {/* Right Column: Dot-Matrix Wordmark & Bio */}
            <div className="flex-1 w-full min-w-0 space-y-5 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start">
                <DotMatrixWordmark text={profile.alias} className="max-w-[560px]" />
              </div>

              <div className="space-y-2">
                <h1 className="text-sm sm:text-base font-bold text-[var(--sig-text)] tracking-tight">
                  {profile.name}
                  <span className="mx-2 text-[var(--sig-muted)] font-normal">·</span>
                  <span className="text-[var(--sig-text)]">{profile.education}</span>
                </h1>

                <p className="text-xs sm:text-[13px] text-[var(--sig-muted)] leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {profile.roleLines[0]}{' '}
                  <br className="hidden sm:inline" />
                  {profile.roleLines[1]}
                </p>
              </div>

              {/* Status Pill + Focus Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="sig-status-pill px-3 py-1.5 text-[10px] tracking-[0.09em]">
                  <span className="w-2 h-2 rounded-full bg-[var(--sig-status-dot)] sig-pulse" />
                  <span>{profile.status}</span>
                </span>
                {profile.focusChips.map((chip) => (
                  <span key={chip} className="sig-chip px-2.5 py-1.5 text-[10px] tracking-[0.08em]">
                    {chip}
                  </span>
                ))}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('projects')}
                  className="sig-btn-primary px-4 py-2.5 text-xs cursor-pointer"
                >
                  <span>View Selected Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="sig-btn-ghost px-4 py-2.5 text-xs cursor-pointer"
                >
                  <span>Get In Touch</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Terminal Footer Row */}
          <div className="mt-4 pt-4 border-t border-[var(--sig-divider)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px]">
            <div className="flex items-center gap-2">
              <span className="text-[var(--sig-accent)] font-semibold">haruki@github:~$</span>
              <span className="text-[var(--sig-muted)]">whoami → ashish_sunil</span>
            </div>
            <span className="text-[var(--sig-muted)] tracking-[0.08em] uppercase">
              APPSEC · AI · WEB &nbsp;•&nbsp; B.TECH CSE
            </span>
          </div>
        </SignatureCard>
      </motion.div>

      {/* 01 // PROFILE & FOCUS */}
      <motion.div {...fadeUp}>
        <SignatureCard className="p-6 sm:p-8">
          <SectionEyebrow
            num="01"
            label="PROFILE & FOCUS"
            meta="cat profile.yml  •  4 PILLARS"
          />

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: profile.yml Terminal Dossier */}
            <div className="lg:col-span-5 sig-surface overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2.5 border-b border-[var(--sig-divider)]">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--sig-accent)] opacity-90" />
                    <span className="w-2 h-2 rounded-full bg-[var(--sig-muted)] opacity-55" />
                    <span className="w-2 h-2 rounded-full bg-[var(--sig-border)]" />
                  </div>
                  <span className="text-[11px] font-semibold text-[var(--sig-muted)] ml-1">
                    profile.yml
                  </span>
                </div>
                <span className="text-[10px] font-bold tracking-[0.1em] text-[var(--sig-accent)]">
                  YAML
                </span>
              </div>

              <div className="p-5 space-y-3 text-xs sm:text-[13px] flex-1 flex flex-col justify-center">
                {dossier.map((row) => (
                  <div key={row.key} className="grid grid-cols-[78px_12px_1fr] items-center">
                    <span className="text-[var(--sig-accent)] font-medium">{row.key}</span>
                    <span className="text-[var(--sig-muted)]">:</span>
                    {row.accent ? (
                      <span className="sig-status-pill px-2.5 py-0.5 text-[11px] w-fit">
                        {row.value}
                      </span>
                    ) : (
                      <span className="text-[var(--sig-text)] truncate" title={row.value}>
                        {row.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: 2×2 Focus Pillars Bento */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((pillar) => (
                <div
                  key={pillar.id}
                  className="relative sig-surface p-5 flex flex-col justify-between gap-4 hover:border-[var(--sig-accent-soft)] transition-colors"
                >
                  <span
                    className="absolute top-0 left-5 w-11 h-[2.5px] rounded-b-sm"
                    style={{ backgroundColor: 'var(--sig-accent)' }}
                    aria-hidden="true"
                  />
                  <div className="flex items-center gap-3 pt-1">
                    <span className="sig-chip px-2 py-0.5 text-[10px]">
                      {pillar.code}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[var(--sig-text)]">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-xs text-[var(--sig-muted)] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </SignatureCard>
      </motion.div>

      {/* 02 // STACK · TOOLBOX */}
      <motion.div {...fadeUp}>
        <SignatureCard className="p-6 sm:p-8">
          <SectionEyebrow
            num="02"
            label="STACK · TOOLBOX"
            meta={`${techStack.length} TECHNOLOGIES`}
          />

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {techStack.map((tech, idx) => (
              <div
                key={tech}
                className="relative sig-surface px-3 py-4 flex flex-col items-center justify-center gap-2.5 group hover:border-[var(--sig-accent-soft)] transition-all"
                title={tech}
              >
                <span
                  className="absolute top-0 left-3 w-5 h-[2px] rounded-b-sm opacity-65"
                  style={{ backgroundColor: 'var(--sig-accent)' }}
                  aria-hidden="true"
                />
                <span className="absolute top-2 right-2.5 text-[9px] text-[var(--sig-muted)] opacity-60 tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="w-11 h-11 rounded-[10px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center group-hover:scale-105 transition-transform">
                  <TechIcon name={tech} className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-[var(--sig-text)] truncate max-w-full">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </SignatureCard>
      </motion.div>

      {/* 03, 04, 05 // LIVE GITHUB TELEMETRY */}
      <motion.div {...fadeUp}>
        <GitHubTelemetry username={profile.githubUsername} />
      </motion.div>

      {/* 06 // SELECTED WORK */}
      <motion.div {...fadeUp} className="space-y-4">
        {/* Heading Strip */}
        <SignatureCard className="px-6 sm:px-8 py-5" retLen={7}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-mono text-sm sm:text-base font-bold tracking-[0.09em] text-[var(--sig-text)] flex items-center gap-2 uppercase">
              <span className="text-[var(--sig-accent)]">06</span>
              <span className="text-[var(--sig-muted)] font-normal">//</span>
              <span>SELECTED WORK</span>
            </h2>
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-[10px] sm:text-[11px] tracking-[0.1em] text-[var(--sig-muted)] uppercase">
                {selectedWorks.length + 1} BUILDS &nbsp;•&nbsp; REPOSITORIES &amp; BOTS
              </span>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="text-[11px] font-semibold text-[var(--sig-accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>All repos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </SignatureCard>

        {/* 2-Column Numbered Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {selectedWorks.map((work, idx) => {
            const langColor = LANG_COLOR_MAP[work.language] || 'var(--sig-accent)';
            return (
              <SignatureCard
                key={work.id}
                interactive
                onClick={() => onSelectProject(work)}
                className="p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="sig-chip px-2 py-0.5 text-[10px] shrink-0">
                        {work.code || String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-[var(--sig-text)] truncate group-hover:text-[var(--sig-accent)] transition-colors">
                        {work.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--sig-muted)] group-hover:text-[var(--sig-accent)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </div>

                  <p className="text-xs sm:text-[13px] text-[var(--sig-muted)] leading-relaxed line-clamp-2">
                    {work.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--sig-text)]">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: langColor }}
                    />
                    <span>{work.language}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {work.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="sig-chip px-2.5 py-1 text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SignatureCard>
            );
          })}
        </div>

        {/* Full-Width Spotlight Strip: Celeste / Celune */}
        {spotlight && (
          <SignatureCard
            interactive
            onClick={() => onSelectProject(spotlight)}
            className="p-6 sm:p-7 group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-14 h-14 rounded-[12px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
                <TechIcon name="Discord" className="w-7 h-7" />
              </div>

              <div className="flex-1 min-w-0 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-base sm:text-lg font-bold tracking-[0.04em] text-[var(--sig-text)] group-hover:text-[var(--sig-accent)] transition-colors">
                    {spotlight.name}
                  </h3>
                  <span className="sig-status-pill px-2.5 py-0.5 text-[10px] tracking-[0.08em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--sig-status-dot)] sig-pulse" />
                    {spotlight.badge}
                  </span>
                </div>

                <p className="text-xs sm:text-[13px] text-[var(--sig-muted)] leading-relaxed">
                  {spotlight.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--sig-text)]">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: LANG_COLOR_MAP[spotlight.language] || 'var(--sig-accent)' }}
                    />
                    {spotlight.language}
                  </span>

                  <div className="flex flex-wrap gap-2">
                    {spotlight.tags.map((tag) => (
                      <span key={tag} className="sig-chip px-2.5 py-1 text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SignatureCard>
        )}
      </motion.div>

      {/* Ambient Audio Lounge Strip */}
      <motion.div {...fadeUp}>
        <SignatureCard className="p-6 sm:p-7">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] font-bold tracking-[0.14em] text-[var(--sig-accent)] uppercase">
                <Headphones className="w-3.5 h-3.5" />
                <span>AUDIO LOUNGE</span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[var(--sig-text)]">
                Curated Soundtrack &amp; Focus Loop
              </h3>
              <p className="text-[11px] sm:text-xs text-[var(--sig-muted)] max-w-md">
                Hover the deck to expand timeline scrubbing, restart, and volume controls.
              </p>
            </div>
            <div className="shrink-0">
              <VinylMusicPlayer />
            </div>
          </div>
        </SignatureCard>
      </motion.div>
    </div>
  );
}
