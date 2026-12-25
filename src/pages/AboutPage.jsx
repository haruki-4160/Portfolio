import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Terminal, FileText, Download } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SignatureCard, { SectionEyebrow } from '../components/Signature/SignatureCard';
import DiscordPresence from '../components/DiscordPresence/DiscordPresence';

export default function AboutPage() {
  const { profile, skillDomains } = portfolioData;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45 }}
      className="space-y-4"
    >
      {/* Header Strip */}
      <SignatureCard className="p-6 sm:p-8">
        <SectionEyebrow
          num="08"
          label="BACKGROUND & LIVE STATUS"
          meta={`${profile.yearOfStudy.toUpperCase()} · ${profile.location.toUpperCase()}`}
        />
        <div className="mt-5 max-w-3xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sig-text)] tracking-tight">
            About {profile.name}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--sig-muted)] leading-relaxed">
            {profile.education} ({profile.yearOfStudy}) building Python &amp; TypeScript
            software, Discord AI systems, defensive security utilities, and modern web
            interfaces.
          </p>
        </div>
      </SignatureCard>

      {/* Main 2-Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Philosophy & Domain Tree */}
        <div className="lg:col-span-7 space-y-4">
          <SignatureCard className="p-6 sm:p-7 space-y-4">
            <h3 className="text-sm font-bold tracking-[0.08em] text-[var(--sig-text)] flex items-center gap-2 uppercase">
              <Shield className="w-4 h-4 text-[var(--sig-accent)]" />
              <span>Focus &amp; Philosophy</span>
            </h3>
            <div className="space-y-3 text-xs sm:text-[13px] text-[var(--sig-muted)] leading-relaxed">
              <p>
                I&rsquo;m a first-year Computer Science Engineering student specializing in{' '}
                <strong className="text-[var(--sig-text)]">Cyber Security</strong>. My work
                started with <strong className="text-[var(--sig-text)]">Discord bot systems</strong>{' '}
                in Python and expanded into credential validation, application security,
                TypeScript AI assistants, and responsive web architecture.
              </p>
              <p>
                I practice{' '}
                <strong className="text-[var(--sig-text)]">AI-Assisted Engineering</strong> —
                using modern AI to accelerate research, prototyping, and stress-testing while
                verifying and understanding the underlying code and security boundaries.
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--sig-divider)] text-xs italic text-[var(--sig-accent)]">
              &ldquo;{profile.quote}&rdquo;
            </div>
          </SignatureCard>

          <SignatureCard className="p-6 sm:p-7 space-y-5">
            <h3 className="text-sm font-bold tracking-[0.08em] text-[var(--sig-text)] flex items-center gap-2 uppercase">
              <Terminal className="w-4 h-4 text-[var(--sig-accent)]" />
              <span>Skill Trees</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {skillDomains.map((dom) => {
                const Icon = dom.icon;
                return (
                  <div key={dom.domain} className="sig-surface p-4 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.1em] text-[var(--sig-accent)]">
                      <Icon className="w-3.5 h-3.5" />
                      <span>{dom.domain}</span>
                    </div>
                    <div className="space-y-2 pl-2 border-l border-[var(--sig-divider)]">
                      {dom.items.map((item) => (
                        <div
                          key={item}
                          className="text-xs text-[var(--sig-text)] flex items-center gap-2"
                        >
                          <span className="text-[var(--sig-muted)]">├──</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </SignatureCard>
        </div>

        {/* Right: Live Discord Presence + Working Resume Download */}
        <div className="lg:col-span-5 space-y-4">
          <DiscordPresence defaultDiscordId={profile.discordId} />

          <SignatureCard className="p-6 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-[10px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[var(--sig-text)]">
                  Resume Dossier
                </h4>
                <p className="text-[11px] text-[var(--sig-muted)] mt-1 leading-relaxed">
                  Download Ashish Sunil&rsquo;s verified academic summary, skills, and project
                  list as a PDF.
                </p>
              </div>
            </div>

            <div className="sig-surface px-3.5 py-2.5 flex items-center justify-between gap-3">
              <span className="text-[11px] text-[var(--sig-text)] truncate">
                Ashish_Sunil_Resume.pdf
              </span>
              <span className="text-[10px] text-[var(--sig-muted)] shrink-0">PDF</span>
            </div>

            <a
              href={profile.resumeUrl}
              download="Ashish_Sunil_Resume.pdf"
              className="sig-btn-primary w-full py-2.5 px-4 text-xs"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </SignatureCard>
        </div>
      </div>
    </motion.div>
  );
}
