import React, { useEffect, useState, useMemo } from 'react';
import SignatureCard, { SectionEyebrow } from './SignatureCard';
import { portfolioData, LANG_COLOR_MAP } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function makeSampleDays() {
  const days = [];
  const start = new Date();
  start.setDate(start.getDate() - 370);
  for (let i = 0; i < 371; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const active = (i * 7 + (i % 5)) % 11 >= 3;
    days.push({
      date: d.toISOString().slice(0, 10),
      count: active ? ((i * 3 + 2) % 9) + 1 : 0,
    });
  }
  return days;
}

function largestRemainder100(items) {
  const total = items.reduce((s, x) => s + x.percent, 0) || 1;
  const scaled = items.map((x, idx) => {
    const raw = (x.percent / total) * 100;
    return { idx, floor: Math.floor(raw), rem: raw - Math.floor(raw), pct: raw };
  });
  const sum = scaled.reduce((s, x) => s + x.floor, 0);
  scaled.sort((a, b) => b.rem - a.rem);
  for (let i = 0; i < 100 - sum; i++) {
    scaled[i % scaled.length].floor += 1;
  }
  scaled.sort((a, b) => a.idx - b.idx);
  return scaled;
}

function computeStreaks(days) {
  let longest = 0;
  let current = 0;
  let run = 0;
  let runStart = null;
  let longestStart = null;
  let longestEnd = null;
  let total = 0;

  for (const day of days) {
    total += day.count || 0;
    if (day.count > 0) {
      if (!run) runStart = day.date;
      run += 1;
      if (run > longest) {
        longest = run;
        longestStart = runStart;
        longestEnd = day.date;
      }
    } else {
      run = 0;
    }
  }

  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      current += 1;
    } else if (i === days.length - 1) {
      // Allow today to be 0 if yesterday was active
      continue;
    } else {
      break;
    }
  }

  return { total, current, longest, longestStart, longestEnd };
}

export default function GitHubTelemetry({ username = 'haruki-4160' }) {
  const { isDark } = useTheme();
  const sample = portfolioData.sampleTelemetry;

  const [repoStats, setRepoStats] = useState({
    isLive: false,
    stars: sample.stats.stars,
    repos: sample.stats.repos,
    languages: sample.languages,
  });

  const [contribData, setContribData] = useState(() => ({
    isLive: false,
    days: makeSampleDays(),
    streak: sample.streak,
  }));

  useEffect(() => {
    let cancelled = false;

    const loadRepos = async () => {
      try {
        const res = await fetch(`https://api.github.com/users/${username}/repos?per_page=100`);
        if (!res.ok) return;
        const repos = await res.json();
        if (!Array.isArray(repos) || repos.length === 0 || cancelled) return;

        const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const langCounts = {};
        for (const r of repos) {
          if (r.language) {
            langCounts[r.language] = (langCounts[r.language] || 0) + 1;
          }
        }
        const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);
        const languages =
          totalLangRepos > 0
            ? Object.entries(langCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5)
                .map(([name, count]) => ({
                  name,
                  percent: +((count / totalLangRepos) * 100).toFixed(1),
                }))
            : sample.languages;

        setRepoStats({
          isLive: true,
          stars,
          repos: repos.length,
          languages,
        });
      } catch {
        // Keep labelled sample fallback
      }
    };

    const loadContributions = async () => {
      try {
        const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
        if (!res.ok) return;
        const json = await res.json();
        if (!Array.isArray(json?.contributions) || json.contributions.length === 0 || cancelled) return;

        const days = json.contributions.slice(-371).map((d) => ({
          date: d.date,
          count: d.count || 0,
        }));
        const streak = computeStreaks(days);
        setContribData({
          isLive: true,
          days,
          streak,
        });
      } catch {
        // Keep labelled sample fallback
      }
    };

    loadRepos();
    loadContributions();
    return () => {
      cancelled = true;
    };
  }, [username, sample.languages, sample.streak]);

  const activityItems = useMemo(() => {
    const commits = contribData.isLive ? contribData.streak.total : sample.stats.commits;
    return [
      { label: 'COMMITS', val: commits },
      { label: 'PULLS', val: sample.stats.pullRequests },
      { label: 'ISSUES', val: sample.stats.issues },
      { label: 'STARS', val: repoStats.stars },
      { label: 'REPOS', val: repoStats.repos },
    ];
  }, [contribData, repoStats, sample.stats]);

  const maxActivity = Math.max(1, ...activityItems.map((i) => i.val));

  const squares = isDark
    ? ['#1C1B27', '#322C4C', '#594C89', '#8A6BE8', '#C9BBFD']
    : ['#E7E5F0', '#CFC7EA', '#A593DE', '#7151CE', '#4F33A8'];

  const languageView = useMemo(() => {
    const alloc = largestRemainder100(repoStats.languages);
    const palette = isDark
      ? ['#B99FF0', '#8A6BE8', '#CBD5E1', '#94A3B8', '#594C89']
      : ['#7151CE', '#A593DE', '#64748B', '#94A3B8', '#4F33A8'];
    const cells = [];
    const enriched = repoStats.languages.map((lang, i) => {
      const color = repoStats.isLive
        ? LANG_COLOR_MAP[lang.name] || palette[i % palette.length]
        : palette[i % palette.length];
      for (let k = 0; k < alloc[i].floor; k++) {
        cells.push({ color, name: lang.name });
      }
      return { ...lang, color, pct: alloc[i].pct };
    });
    return { cells, enriched };
  }, [repoStats, isDark]);

  const heatmap = useMemo(() => {
    const days = contribData.days.slice(-371);
    const longStart = contribData.streak.longestStart
      ? days.findIndex((d) => d.date === contribData.streak.longestStart)
      : -1;
    const longEnd = contribData.streak.longestEnd
      ? days.findIndex((d) => d.date === contribData.streak.longestEnd)
      : -1;

    const months = [];
    let lastMonth = -1;
    let lastCol = -10;
    const cells = days.map((d, i) => {
      const col = Math.floor(i / 7);
      const row = i % 7;
      if (row === 0 && d.date) {
        const m = Number(d.date.slice(5, 7)) - 1;
        if (!Number.isNaN(m) && m !== lastMonth && col < 51 && col - lastCol >= 3) {
          months.push({ col, label: MONTH_NAMES[m] });
          lastMonth = m;
          lastCol = col;
        }
      }
      const c = d.count || 0;
      const intensity = c === 0 ? 0 : c <= 2 ? 1 : c <= 4 ? 2 : c <= 7 ? 3 : 4;
      const inLongest = longStart >= 0 && longEnd >= longStart && i >= longStart && i <= longEnd;
      return {
        col,
        row,
        date: d.date,
        count: c,
        inLongest,
        fill: inLongest ? 'var(--sig-accent)' : squares[intensity],
      };
    });

    const totalCols = Math.ceil(days.length / 7);
    return { cells, months, totalCols };
  }, [contribData, squares]);

  return (
    <div className="space-y-4">
      {/* 2-Column Pair: 03 // ACTIVITY + 04 // LANGUAGES */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 03 // ACTIVITY */}
        <SignatureCard className="p-6 sm:p-7">
          <SectionEyebrow
            num="03"
            label="ACTIVITY"
            meta={repoStats.isLive && contribData.isLive ? 'LIVE + SAMPLE' : 'SAMPLE DATA'}
          />

          <div className="mt-8 grid grid-cols-5 gap-3 sm:gap-4 items-end h-[210px] pt-6">
            {activityItems.map((item) => {
              const rows = Math.max(
                2,
                Math.round(2 + (Math.log1p(item.val) / Math.log1p(maxActivity)) * 8)
              );
              return (
                <div key={item.label} className="flex flex-col items-center justify-end h-full">
                  <span className="text-base sm:text-lg font-bold text-[var(--sig-text)] tabular-nums mb-2">
                    {item.val}
                  </span>
                  <div className="w-full max-w-[68px] flex flex-col gap-[3px]">
                    {Array.from({ length: rows }).map((_, j) => {
                      const ratio = rows === 1 ? 1 : 1 - j / (rows - 1);
                      const level = Math.min(4, Math.max(1, Math.floor(ratio * 4) + 1));
                      return (
                        <div
                          key={j}
                          className="h-[11px] sm:h-[13px] w-full rounded-[3.5px] transition-transform duration-200 hover:scale-x-105"
                          style={{ backgroundColor: squares[level] }}
                        />
                      );
                    })}
                  </div>
                  <span className="mt-3 text-[9px] sm:text-[10px] font-semibold tracking-[0.08em] text-[var(--sig-muted)]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </SignatureCard>

        {/* 04 // LANGUAGES · 100 CELLS */}
        <SignatureCard className="p-6 sm:p-7">
          <SectionEyebrow
            num="04"
            label="LANGUAGES · 100 CELLS"
            meta={repoStats.isLive ? `LIVE · ${repoStats.repos} REPOS` : 'SAMPLE DATA'}
          />

          <div className="mt-6 flex flex-col sm:flex-row items-center gap-6">
            {/* 10x10 Waffle Grid */}
            <div className="grid grid-cols-10 gap-[5px] shrink-0">
              {Array.from({ length: 100 }).map((_, i) => {
                const cell = languageView.cells[i];
                return (
                  <div
                    key={i}
                    className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] rounded-[4px] transition-transform duration-150 hover:scale-110"
                    style={{ backgroundColor: cell?.color || squares[0] }}
                    title={cell?.name || 'Other'}
                  />
                );
              })}
            </div>

            {/* Breakdown Legend & Tracks */}
            <div className="flex-1 w-full space-y-3.5">
              {languageView.enriched.map((lang) => (
                <div key={lang.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-semibold text-[var(--sig-text)]">
                      <span
                        className="w-2.5 h-2.5 rounded-[3px]"
                        style={{ backgroundColor: lang.color }}
                      />
                      {lang.name}
                    </span>
                    <span className="text-[11px] text-[var(--sig-muted)] tabular-nums">
                      {lang.pct.toFixed(1)}%
                    </span>
                  </div>
                  <div
                    className="h-1 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: squares[0] }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.max(4, lang.pct)}%`,
                        backgroundColor: lang.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SignatureCard>
      </div>

      {/* 05 // STREAK · CONTRIBUTION YEAR */}
      <SignatureCard className="p-6 sm:p-7">
        <SectionEyebrow
          num="05"
          label="STREAK · CONTRIBUTION YEAR"
          meta={contribData.isLive ? `LIVE · @${username}` : 'SAMPLE DATA'}
        />

        <div className="mt-6 flex flex-col xl:flex-row gap-8 items-start xl:items-center">
          {/* Heatmap Grid */}
          <div className="flex-1 w-full overflow-x-auto pb-2">
            <div className="min-w-[660px]">
              <svg
                viewBox={`0 0 ${heatmap.totalCols * 14 + 4} 126`}
                className="w-full h-auto block"
                role="img"
                aria-label="Contribution heatmap calendar"
              >
                {heatmap.months.map((m) => (
                  <text
                    key={`${m.label}-${m.col}`}
                    x={m.col * 14}
                    y="12"
                    fontSize="10"
                    fill="var(--sig-muted)"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {m.label}
                  </text>
                ))}
                {heatmap.cells.map((cell) => (
                  <rect
                    key={cell.date}
                    x={cell.col * 14}
                    y={22 + cell.row * 14}
                    width="11"
                    height="11"
                    rx="2.5"
                    fill={cell.fill}
                    className={cell.inLongest ? 'sig-pulse' : undefined}
                  >
                    <title>
                      {cell.date}: {cell.count} contribution{cell.count === 1 ? '' : 's'}
                    </title>
                  </rect>
                ))}
              </svg>

              <div className="mt-2 flex items-center gap-2 text-[10px] tracking-[0.08em] text-[var(--sig-muted)]">
                <span>LESS</span>
                {squares.map((sq, i) => (
                  <span
                    key={i}
                    className="w-3 h-3 rounded-[2.5px]"
                    style={{ backgroundColor: sq }}
                  />
                ))}
                <span>MORE</span>
              </div>
            </div>
          </div>

          {/* KPI Column */}
          <div className="xl:border-l xl:border-[var(--sig-divider)] xl:pl-8 grid grid-cols-3 xl:grid-cols-1 gap-5 w-full xl:w-[240px] shrink-0">
            <div>
              <div
                className="text-2xl sm:text-3xl font-bold tabular-nums text-[var(--sig-accent)]"
                style={isDark ? { textShadow: '0 0 18px rgba(185,159,240,0.35)' } : undefined}
              >
                {contribData.streak.total}
              </div>
              <div className="text-[10px] tracking-[0.09em] text-[var(--sig-muted)] mt-1">
                TOTAL CONTRIBUTIONS
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[var(--sig-text)]">
                {contribData.streak.current}
              </div>
              <div className="text-[10px] tracking-[0.09em] text-[var(--sig-muted)] mt-1">
                CURRENT STREAK (DAYS)
              </div>
            </div>

            <div>
              <div className="text-2xl sm:text-3xl font-bold tabular-nums text-[var(--sig-text)]">
                {contribData.streak.longest}
              </div>
              <div className="text-[10px] tracking-[0.09em] text-[var(--sig-muted)] mt-1">
                LONGEST STREAK (DAYS)
              </div>
              <div className="text-[11px] text-[var(--sig-muted)] mt-1">
                {contribData.streak.longestStart || '—'} → {contribData.streak.longestEnd || '—'}
              </div>
            </div>
          </div>
        </div>
      </SignatureCard>
    </div>
  );
}
