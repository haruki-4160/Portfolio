import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import SmoothScroll from './components/SmoothScroll/SmoothScroll';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import BackgroundGrid from './components/Background/BackgroundGrid';
import AppleDock from './components/AppleDock/AppleDock';
import ThemeSwitch from './components/ThemeSwitch/ThemeSwitch';
import SoundToggle from './components/SoundToggle/SoundToggle';
import ProjectModal from './components/ProjectModal/ProjectModal';
import SignatureCard from './components/Signature/SignatureCard';
import { portfolioData } from './data/portfolioData';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function TerminalFooter() {
  const { isDark } = useTheme();
  const { footer } = portfolioData;
  const squares = isDark
    ? ['#322C4C', '#594C89', '#8A6BE8', '#C9BBFD']
    : ['#CFC7EA', '#A593DE', '#7151CE', '#4F33A8'];

  const barCount = 48;

  return (
    <SignatureCard className="px-6 sm:px-8 py-5 sm:py-6" retLen={7}>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-[13px]">
        <div className="flex items-center gap-2 font-semibold text-[var(--sig-text)] min-w-0">
          <span className="text-[var(--sig-accent)]">$</span>
          <span className="truncate">{footer.left}</span>
          <span className="inline-block w-2 h-4 rounded-[2px] bg-[var(--sig-accent)] sig-blink shrink-0" />
        </div>
        <div className="text-[11px] sm:text-xs text-[var(--sig-muted)] shrink-0">
          {footer.right}
        </div>
      </div>

      {/* Animated 48-bar Lavender & Silver Signal Equalizer */}
      <div
        className="mt-5 h-7 flex items-center justify-between gap-[3px] sm:gap-[6px]"
        aria-hidden="true"
      >
        {Array.from({ length: barCount }).map((_, i) => {
          const height = 10 + Math.round(Math.abs(Math.sin(i * 0.42)) * 18);
          return (
            <span
              key={i}
              className="flex-1 max-w-[16px] rounded-[3px] sig-wave"
              style={{
                height: `${height}px`,
                backgroundColor: squares[i % squares.length],
                animationDelay: `${((i * 0.08) % 2.4).toFixed(2)}s`,
              }}
            />
          );
        })}
      </div>
    </SignatureCard>
  );
}

function PortfolioApp() {
  const { profile } = portfolioData;
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sections = ['home', 'projects', 'about', 'contact'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.35;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId) => {
    setActiveTab(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      if (window.lenis) {
        window.lenis.scrollTo(el, { offset: -76, duration: 1.0 });
      } else {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col text-[var(--sig-text)]">
      <LoadingScreen onComplete={() => setLoading(false)} />
      <ScrollProgress />
      <BackgroundGrid />

      <motion.div
        initial={{ opacity: 0 }}
        animate={!loading ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col min-h-screen"
      >
        {/* Sticky Signature Top Bar */}
        <header
          className="sticky top-0 z-40 w-full backdrop-blur-md border-b border-[var(--sig-border)] transition-colors duration-300"
          style={{ backgroundColor: 'var(--sig-bar-bg)' }}
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-3 group text-left cursor-pointer min-w-0"
            >
              <div className="w-8 h-8 rounded-[8px] overflow-hidden border border-[var(--sig-border)] bg-[var(--sig-surface)] shrink-0 group-hover:border-[var(--sig-accent)] transition-colors">
                <img
                  src={profile.crest}
                  alt="Haruki Crest"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="font-mono font-bold text-xs sm:text-sm tracking-[0.06em] text-[var(--sig-text)] truncate">
                  {profile.alias}
                  <span className="text-[var(--sig-muted)] font-normal mx-1.5">//</span>
                  <span className="text-[var(--sig-accent)] font-medium">
                    @{profile.githubUsername}
                  </span>
                  <span className="hidden md:inline text-[var(--sig-muted)] font-normal">
                    {' '}· Signature Edition
                  </span>
                </div>
              </div>
            </button>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <SoundToggle />
              <ThemeSwitch />
            </div>
          </div>
        </header>

        {/* Centered Signature Sheet */}
        <div className="max-w-[1280px] w-full mx-auto px-3 sm:px-5 pt-5 sm:pt-7 pb-28 sm:pb-32 flex-1">
          <div
            className="rounded-[16px] border border-[var(--sig-border)] p-3 sm:p-5 space-y-6 transition-colors duration-300"
            style={{ backgroundColor: 'var(--sig-sheet)' }}
          >
            <main className="space-y-6">
              <section id="home" className="scroll-mt-24">
                <Home onNavigate={handleNavigate} onSelectProject={setSelectedProject} />
              </section>

              <section id="projects" className="scroll-mt-24">
                <ProjectsPage onSelectProject={setSelectedProject} />
              </section>

              <section id="about" className="scroll-mt-24">
                <AboutPage />
              </section>

              <section id="contact" className="scroll-mt-24">
                <ContactPage />
              </section>
            </main>

            {/* Terminal Footer Card */}
            <footer>
              <TerminalFooter />
            </footer>
          </div>
        </div>
      </motion.div>

      <AppleDock activeTab={activeTab} onNavigate={handleNavigate} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <PortfolioApp />
      </SmoothScroll>
    </ThemeProvider>
  );
}
