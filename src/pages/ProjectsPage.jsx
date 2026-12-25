import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, ArrowUpRight, Star, GitFork } from 'lucide-react';
import { portfolioData, LANG_COLOR_MAP } from '../data/portfolioData';
import SignatureCard, { SectionEyebrow } from '../components/Signature/SignatureCard';
import RetroSearchBar from '../components/RetroSearchBar/RetroSearchBar';

function mapRepoCategory(lang, topics = []) {
  const combined = `${lang || ''} ${topics.join(' ')}`.toLowerCase();
  if (
    combined.includes('python') ||
    combined.includes('ai') ||
    combined.includes('ml') ||
    combined.includes('torch') ||
    combined.includes('bot')
  ) {
    return 'AI/ML';
  }
  if (
    combined.includes('react') ||
    combined.includes('next') ||
    combined.includes('vue') ||
    combined.includes('html') ||
    combined.includes('css') ||
    combined.includes('javascript') ||
    combined.includes('typescript')
  ) {
    return 'Web Apps';
  }
  if (
    combined.includes('rust') ||
    combined.includes('c++') ||
    combined.includes('shell') ||
    combined.includes('cli') ||
    combined.includes('go') ||
    combined.includes('security')
  ) {
    return 'Tools';
  }
  return 'Web Apps';
}

export default function ProjectsPage({ onSelectProject }) {
  const username = portfolioData.profile.githubUsername;
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [githubRepos, setGithubRepos] = useState(() =>
    portfolioData.selectedWorks.map((w, i) => ({
      ...w,
      code: w.code || String(i + 1).padStart(2, '0'),
      category: w.category || mapRepoCategory(w.language, w.tags),
      stars: 0,
      forks: 0,
    }))
  );
  const [refreshing, setRefreshing] = useState(false);
  const [isLive, setIsLive] = useState(false);

  const fetchGitHubRepos = async () => {
    try {
      setRefreshing(true);
      const res = await fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=50`
      );
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const formatted = data.map((repo, idx) => {
          const lang = repo.language || (repo.topics && repo.topics[0]) || 'Code';
          return {
            id: `gh-${repo.id}`,
            code: String(idx + 1).padStart(2, '0'),
            name: repo.name,
            title: repo.name.replace(/[-_]/g, ' '),
            language: lang,
            category: mapRepoCategory(repo.language, repo.topics),
            badge: repo.stargazers_count > 0 ? `${repo.stargazers_count} STARS` : 'GITHUB REPO',
            description:
              repo.description || `Public GitHub repository maintained by @${username}.`,
            fullDescription: repo.description
              ? `${repo.description}\n\nRepository: ${repo.full_name}\nStars: ${repo.stargazers_count} | Forks: ${repo.forks_count}\nLast updated: ${new Date(repo.updated_at).toLocaleDateString()}`
              : `Public GitHub repository maintained by @${username}.`,
            tags: [repo.language, ...(repo.topics || [])].filter(Boolean).slice(0, 4),
            liveUrl: repo.homepage || null,
            githubUrl: repo.html_url,
            stars: repo.stargazers_count,
            forks: repo.forks_count,
            image:
              'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=80',
          };
        });
        setGithubRepos(formatted);
        setIsLive(true);
      }
    } catch {
      // Keep curated fallback silently
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchGitHubRepos();
  }, []);

  const categories = ['All', 'Web Apps', 'AI/ML', 'Tools'];

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return githubRepos.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch =
        (p.title || '').toLowerCase().includes(query) ||
        (p.description || '').toLowerCase().includes(query) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(query));
      return matchesCat && matchesSearch;
    });
  }, [githubRepos, selectedCategory, searchQuery]);

  return (
    <div className="space-y-4">
      {/* Header & Controls Card */}
      <SignatureCard className="p-6 sm:p-8 space-y-6">
        <SectionEyebrow
          num="07"
          label="REPOSITORIES & ARCHIVE"
          meta={`${filteredProjects.length} / ${githubRepos.length} SHOWN`}
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--sig-text)] tracking-tight">
              Code Arsenal &amp; Open Source
            </h2>
            <p className="text-xs sm:text-sm text-[var(--sig-muted)] leading-relaxed">
              Public repositories synchronized directly from GitHub with live star counts,
              language tags, and search filtering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="sig-status-pill px-3 py-1.5 text-[10px] tracking-[0.08em]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--sig-status-dot)] sig-pulse" />
              <span>{isLive ? `LIVE SYNC: @${username}` : `CURATED: @${username}`}</span>
            </span>
            <button
              type="button"
              onClick={fetchGitHubRepos}
              disabled={refreshing}
              className="sig-btn-ghost px-3 py-1.5 text-[11px] cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{refreshing ? 'Syncing...' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-2 border-t border-[var(--sig-divider)]">
          <RetroSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onFilterClick={() => {
              const nextIdx = (categories.indexOf(selectedCategory) + 1) % categories.length;
              setSelectedCategory(categories[nextIdx]);
            }}
            placeholder="search repositories, languages, tags..."
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-[7px] text-[11px] font-mono font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[var(--sig-accent)] text-white dark:text-[#0E0E14] border-[var(--sig-accent)]'
                    : 'bg-[var(--sig-chip-bg)] text-[var(--sig-chip-text)] border-[var(--sig-chip-border)] hover:border-[var(--sig-accent)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </SignatureCard>

      {/* 2-Column Repository Cards */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((proj, idx) => {
            const langColor = LANG_COLOR_MAP[proj.language] || 'var(--sig-accent)';
            return (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
              >
                <SignatureCard
                  interactive
                  onClick={() => onSelectProject(proj)}
                  className="p-6 h-full flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="sig-chip px-2 py-0.5 text-[10px] shrink-0 tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[var(--sig-text)] truncate group-hover:text-[var(--sig-accent)] transition-colors">
                          {proj.title}
                        </h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--sig-muted)] group-hover:text-[var(--sig-accent)] transition-colors shrink-0" />
                    </div>
                    <p className="text-xs text-[var(--sig-muted)] leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-2 font-semibold text-[var(--sig-text)]">
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: langColor }}
                        />
                        {proj.language}
                      </span>

                      <div className="flex items-center gap-3 text-[var(--sig-muted)] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3" />
                          {proj.stars ?? 0}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3 h-3" />
                          {proj.forks ?? 0}
                        </span>
                      </div>
                    </div>

                    {proj.tags?.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {proj.tags.slice(0, 4).map((tag) => (
                          <span key={tag} className="sig-chip px-2 py-0.5 text-[10px]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </SignatureCard>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <SignatureCard className="p-12 text-center space-y-3">
          <p className="text-sm font-bold text-[var(--sig-text)]">
            No repositories match your filter
          </p>
          <p className="text-xs text-[var(--sig-muted)]">
            Try clearing your search query or switching category pills.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="sig-btn-ghost px-4 py-2 text-xs cursor-pointer mt-2"
          >
            Reset Filters
          </button>
        </SignatureCard>
      )}
    </div>
  );
}
