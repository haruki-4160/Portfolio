import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Copy,
  Check,
  ArrowUpRight,
  Paperclip,
  X,
  AlertCircle,
  CheckCircle2,
  ScanLine,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SignatureCard, { SectionEyebrow } from '../components/Signature/SignatureCard';
import TechIcon from '../components/TechIcon/TechIcon';
import { soundFx } from '../utils/soundEffects';

export default function ContactPage() {
  const { profile, links } = portfolioData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    projectType: 'Discord Bot & AI Systems',
  });
  const [attachedFile, setAttachedFile] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.name.trim()) {
      setErrorMessage('Please provide your name.');
      return;
    }
    if (!validateEmail(formData.email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.trim().length < 5) {
      setErrorMessage('Please write a brief message (minimum 5 characters).');
      return;
    }

    setSubmitted(true);
    soundFx.playSuccess();

    const subject = encodeURIComponent(`[Portfolio] ${formData.projectType} — ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.projectType}\n${
        attachedFile ? `Attachment note: ${attachedFile.name}\n` : ''
      }\n${formData.message}`
    );

    // Prepare instant mailto handoff without blocking the UI
    setTimeout(() => {
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }, 350);

    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        message: '',
        projectType: 'Discord Bot & AI Systems',
      });
      setAttachedFile(null);
      setSubmitted(false);
    }, 4500);
  };

  const handleCopyEmail = () => {
    soundFx.playPop();
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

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
          num="09"
          label="CONTACT & CHANNELS"
          meta="OPEN FOR COLLABORATION"
        />
        <div className="mt-5 max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sig-text)] tracking-tight">
            Let&rsquo;s Build Something Solid.
          </h2>
          <p className="text-xs sm:text-sm text-[var(--sig-muted)] leading-relaxed">
            Have a security tool, Discord system, or web build in mind? Send a message or
            reach out directly through any channel below.
          </p>
        </div>
      </SignatureCard>

      {/* Main Contact Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left: Terminal Contact Form */}
        <SignatureCard className="lg:col-span-7 p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {errorMessage && (
              <div className="p-3 rounded-[9px] border border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="sig-status-pill w-full p-3 text-xs font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>
                    Message ready — opening your mail client to deliver to {profile.email}.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold tracking-[0.06em] text-[var(--sig-accent)] uppercase">
                  name:
                </label>
                <input
                  required
                  type="text"
                  placeholder="Alex Morgan"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-[9px] bg-[var(--sig-surface)] border border-[var(--sig-border)] focus:border-[var(--sig-accent)] outline-none text-xs sm:text-sm text-[var(--sig-text)] placeholder:text-[var(--sig-muted)] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold tracking-[0.06em] text-[var(--sig-accent)] uppercase">
                  email:
                </label>
                <input
                  required
                  type="email"
                  placeholder="alex@domain.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errorMessage) setErrorMessage('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-[9px] bg-[var(--sig-surface)] border border-[var(--sig-border)] focus:border-[var(--sig-accent)] outline-none text-xs sm:text-sm text-[var(--sig-text)] placeholder:text-[var(--sig-muted)] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold tracking-[0.06em] text-[var(--sig-accent)] uppercase">
                topic:
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-[9px] bg-[var(--sig-surface)] border border-[var(--sig-border)] focus:border-[var(--sig-accent)] outline-none text-xs sm:text-sm text-[var(--sig-text)] transition-colors"
              >
                <option value="Discord Bot & AI Systems">Discord Bot &amp; AI Systems</option>
                <option value="AppSec / Security Utility">AppSec / Security Utility</option>
                <option value="Web & Frontend Application">Web &amp; Frontend Application</option>
                <option value="Collaboration / Architecture">Collaboration / Architecture</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold tracking-[0.06em] text-[var(--sig-accent)] uppercase">
                message:
              </label>
              <textarea
                required
                rows={5}
                placeholder="Share a quick brief about your idea, stack, or timeline..."
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errorMessage) setErrorMessage('');
                }}
                className="w-full px-3.5 py-2.5 rounded-[9px] bg-[var(--sig-surface)] border border-[var(--sig-border)] focus:border-[var(--sig-accent)] outline-none text-xs sm:text-sm text-[var(--sig-text)] placeholder:text-[var(--sig-muted)] transition-colors resize-none"
              />
            </div>

            {/* Optional Attachment Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="sig-btn-ghost px-3 py-2 text-[11px] cursor-pointer">
                <input
                  type="file"
                  className="hidden"
                  onChange={(e) => setAttachedFile(e.target.files?.[0] || null)}
                />
                <Paperclip className="w-3.5 h-3.5" />
                <span>{attachedFile ? 'Change spec note' : 'Reference file (optional)'}</span>
              </label>

              {attachedFile && (
                <div className="sig-chip px-2.5 py-1 text-[10px]">
                  <span className="truncate max-w-[180px]">{attachedFile.name}</span>
                  <button
                    type="button"
                    onClick={() => setAttachedFile(null)}
                    className="hover:text-[var(--sig-text)] cursor-pointer"
                    title="Remove file"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="sig-btn-primary w-full py-3 px-5 text-xs tracking-[0.06em] uppercase cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitted ? 'Opening Mail Client...' : 'Send Message'}</span>
            </button>
          </form>
        </SignatureCard>

        {/* Right: Direct Email + Instagram QR */}
        <div className="lg:col-span-5 space-y-4">
          {/* Direct Email Card */}
          <SignatureCard className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-[0.1em] text-[var(--sig-accent)] uppercase">
                DIRECT MAIL
              </span>
              <span className="text-[10px] text-[var(--sig-muted)]">PRIMARY</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="flex-1 sig-surface px-3.5 py-2.5 flex items-center justify-between gap-2 text-[11px] text-[var(--sig-text)] hover:border-[var(--sig-accent)] transition-colors min-w-0"
              >
                <span className="truncate">{profile.email}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--sig-accent)] shrink-0" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="sig-btn-ghost px-3.5 py-2.5 text-[11px] cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[var(--sig-status-dot)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </SignatureCard>

          {/* Instagram QR Card */}
          <SignatureCard className="p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-[9px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
                  <TechIcon name="Instagram" className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[var(--sig-text)]">Instagram</h4>
                  <p className="text-[11px] text-[var(--sig-muted)]">{profile.instagramHandle}</p>
                </div>
              </div>
              <span className="sig-chip px-2 py-0.5 text-[10px]">
                <ScanLine className="w-3 h-3" />
                QR
              </span>
            </div>

            <div className="bg-white p-3.5 rounded-[10px] border border-[var(--sig-border)] flex flex-col items-center">
              <img
                src="/instagram-qr.png"
                alt="Hues of Haruki Instagram QR Code"
                className="w-44 h-44 object-contain"
                loading="lazy"
              />
              <span className="text-[10px] text-[#616375] mt-1 font-medium">
                Scan with camera or Instagram
              </span>
            </div>

            <a
              href={profile.instagram}
              target="_blank"
              rel="noreferrer"
              className="sig-btn-ghost w-full py-2.5 px-4 text-[11px]"
            >
              <span>Open {profile.instagramHandle}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </SignatureCard>
        </div>
      </div>

      {/* 5-Up Signature Links Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {links.map((link) => (
          <SignatureCard
            key={link.key}
            as="a"
            href={link.url}
            target={link.url.startsWith('mailto:') ? undefined : '_blank'}
            rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
            interactive
            retPad={7}
            retLen={6}
            className="p-4 flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-[10px] bg-[var(--sig-chip-bg)] border border-[var(--sig-chip-border)] text-[var(--sig-accent)] flex items-center justify-center shrink-0">
              <TechIcon name={link.icon} className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[var(--sig-text)] truncate group-hover:text-[var(--sig-accent)] transition-colors">
                {link.label}
              </div>
              <div className="text-[10px] text-[var(--sig-muted)] truncate">
                {link.sublabel}
              </div>
            </div>
            <ArrowUpRight className="w-3.5 h-3.5 text-[var(--sig-muted)] group-hover:text-[var(--sig-accent)] shrink-0 hidden sm:block" />
          </SignatureCard>
        ))}
      </div>
    </motion.div>
  );
}
