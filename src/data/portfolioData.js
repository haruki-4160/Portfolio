import { Shield, Terminal, Bot, Globe, Cpu, Code2 } from 'lucide-react';

export const portfolioData = {
  profile: {
    name: 'Ashish Sunil',
    alias: 'HARUKI',
    githubUsername: 'haruki-4160',
    discordUsername: 'lunar_.ash',
    title: 'Cybersecurity Specialist & Discord Systems Developer',
    tagline:
      'Python & TypeScript developer building security tools, Discord AI systems & interactive web experiences.',
    roleLines: [
      'Python & TypeScript developer building security tools,',
      'Discord AI systems & interactive web experiences.',
    ],
    education: 'B.Tech CSE — Cyber Security',
    yearOfStudy: 'First Year',
    location: 'India / Remote',
    status: 'OPEN FOR COLLABORATION',
    statusSlug: 'open_for_collaboration',
    focusChips: ['APPSEC', 'AI SYSTEMS', 'DISCORD BOTS', 'WEB TOOLS'],
    quote: "Champions Don't Specialize in One Type !",
    email: 'ashishsunil4160@gmail.com',
    discordId: '1098483466926030869',
    github: 'https://github.com/haruki-4160',
    linkedin: 'https://www.linkedin.com/in/ashish-sunil-159503364/',
    instagram: 'https://www.instagram.com/huesofharuki?igsi=MW5mcWQ0cXFtN3ppNg%3D%3D',
    instagramHandle: '@huesofharuki',
    portfolioUrl: 'https://haruki-portfolio-five.vercel.app/',
    specialty: 'AppSec · Discord AI Systems · Web Tools',
    primaryLanguage: 'Python · TypeScript · JavaScript',
    interests: [
      'Cybersecurity',
      'AppSec',
      'Discord Systems',
      'AI-Assisted Dev',
      'Web Experiences',
      'Software Architecture',
    ],
    photo: '/haruki-photo.jpg',
    crest: '/haruki-logo.png',
    resumeUrl: '/Ashish_Sunil_Resume.pdf',
    stats: [
      { label: 'Degree Focus', value: 'CyberSec' },
      { label: 'Core Langs', value: 'Py / TS' },
      { label: 'Active Builds', value: '6+ Systems' },
      { label: 'Year of Study', value: '1st Year' },
    ],
  },

  dossier: [
    { key: 'handle', value: 'haruki-4160' },
    { key: 'name', value: 'Ashish Sunil (Haruki)' },
    { key: 'degree', value: 'B.Tech CSE — Cyber Security' },
    { key: 'focus', value: 'AppSec · Auth · Threat Modeling' },
    { key: 'primary', value: 'Python · TypeScript · JavaScript' },
    { key: 'bots', value: 'Celeste / Celune / Sryaa' },
    { key: 'status', value: 'open_for_collaboration', accent: true },
  ],

  pillars: [
    {
      id: 'appsec',
      code: '01',
      title: 'AppSec & Security',
      subtitle: 'DEFENSIVE SYSTEMS',
      icon: Shield,
      desc: 'Credential validation, auth flows, network fundamentals & hardening.',
    },
    {
      id: 'discord-ai',
      code: '02',
      title: 'Discord & AI Systems',
      subtitle: 'BOTS & AUTOMATION',
      icon: Bot,
      desc: 'AI-assisted tutors, moderation bots & community automations.',
    },
    {
      id: 'web-experiences',
      code: '03',
      title: 'Web Experiences',
      subtitle: 'FRONTEND & UI',
      icon: Globe,
      desc: 'Modern web apps, portfolios & responsive utility tools.',
    },
    {
      id: 'ai-eng',
      code: '04',
      title: 'AI-Assisted Eng',
      subtitle: 'PROTOTYPING & QA',
      icon: Cpu,
      desc: 'Rapid prototyping, stress-testing & debugging clean, verified code.',
    },
  ],

  whatIBuild: [
    {
      id: 'discord-systems',
      title: 'Discord Systems',
      subtitle: 'MODERATION & UTILITIES',
      icon: Bot,
      description:
        'Moderation bots, music engines, AI chat systems, community utilities, and custom Discord API integrations.',
    },
    {
      id: 'web-experiences',
      title: 'Web Experiences',
      subtitle: 'FRONTEND & UI',
      icon: Globe,
      description:
        'Modern cyber-editorial interfaces, responsive event websites, and interactive experimental UI designs.',
    },
    {
      id: 'software-tools',
      title: 'Software Projects',
      subtitle: 'SYSTEMS & APPS',
      icon: Terminal,
      description:
        'Custom developer tools, lightweight scripts, and security utilities built to solve problems and automate workflows.',
    },
    {
      id: 'ai-dev',
      title: 'AI-Assisted Dev',
      subtitle: 'RESEARCH & PROTOTYPING',
      icon: Cpu,
      description:
        'Leveraging modern AI to research, prototype, debug, and accelerate production while mastering core architectures.',
    },
  ],

  skillDomains: [
    {
      domain: 'CYBERSECURITY',
      icon: Shield,
      items: [
        'Security Fundamentals',
        'Application Security & Auth',
        'Credential Validation',
        'Systems & Networks',
        'Threat Modeling',
      ],
    },
    {
      domain: 'DEVELOPMENT',
      icon: Code2,
      items: [
        'Python (Primary)',
        'TypeScript & JavaScript',
        'APIs / REST Architecture',
        'Linux CLI & Shell',
        'Software Architecture',
      ],
    },
  ],

  techStack: [
    'Python',
    'TypeScript',
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'MySQL',
    'HTML5',
    'CSS3',
    'Linux',
    'Git',
    'GitHub',
    'Discord.py',
    'Vercel',
    'VS Code',
    'Shell',
  ],

  selectedWorks: [
    {
      id: 'celeste-tutor-ai',
      code: '01',
      title: 'Celeste Tutor AI',
      type: 'AI Assistant',
      category: 'AI/ML',
      language: 'TypeScript',
      stack: ['AI Assistant', 'TypeScript', 'Automation'],
      tags: ['AI Assistant', 'TypeScript', 'Automation'],
      description:
        'AI-assisted tutoring system built with TypeScript and modern AI API integrations.',
      fullDescription:
        'Celeste Tutor AI is an AI-assisted tutoring and study companion built with TypeScript. It integrates modern LLM APIs with structured prompt flows and automated response handling to help students break down technical topics faster.',
      features: [
        'Context-aware tutoring flows powered by AI API integrations',
        'Typed modular architecture in TypeScript',
        'Automated study guidance and problem breakdown',
        'Built for fast iteration and community deployment',
      ],
      highlight: 'AI TUTOR',
      badge: 'AI SYSTEM',
      githubUrl: 'https://github.com/haruki-4160/Celeste-Tutor-Ai',
      image:
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    },
    {
      id: 'portfolio',
      code: '02',
      title: 'Portfolio',
      type: 'Web Experience',
      category: 'Web Apps',
      language: 'JavaScript',
      stack: ['React', 'Vercel', 'Web'],
      tags: ['React', 'Vercel', 'Web'],
      description:
        'Personal web portfolio showcasing projects, UI architecture, and interactive tools.',
      fullDescription:
        'The Haruki Signature Edition portfolio engineered with React 18, Tailwind CSS, and Framer Motion. Combines a Lavender & Silver cyber-editorial design system with live GitHub synchronization, Lanyard WebSocket Discord presence, and an ambient YouTube vinyl deck.',
      features: [
        'Dot-matrix wordmark & duotone mosaic portrait canvas',
        'Live GitHub repo sync, language waffle & telemetry charts',
        'Real-time WebSocket Discord presence & Spotify widget',
        'Persistent light/dark theme tokens with reduced-motion support',
      ],
      highlight: 'SIGNATURE UI',
      badge: 'WEB APP',
      liveUrl: 'https://haruki-portfolio-five.vercel.app/',
      githubUrl: 'https://github.com/haruki-4160/Portfolio',
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&q=80',
    },
    {
      id: 'passchecker',
      code: '03',
      title: 'PassChecker',
      type: 'Security Tool',
      category: 'Tools',
      language: 'JavaScript',
      stack: ['Security', 'Validation', 'HTML/CSS'],
      tags: ['Security', 'Validation', 'HTML/CSS'],
      description:
        'Browser-based password and credential validation utility for defensive security.',
      fullDescription:
        'PassChecker evaluates password strength and credential hygiene entirely client-side inside the browser. Designed as a practical defensive AppSec utility so sensitive inputs never leave the user device.',
      features: [
        'Zero-knowledge client-side credential analysis',
        'Entropy, length & pattern vulnerability scoring',
        'Instant actionable hardening feedback',
        'Lightweight, responsive HTML/CSS/JS build',
      ],
      highlight: 'APPSEC',
      badge: 'SECURITY',
      githubUrl: 'https://github.com/haruki-4160/passchecker',
      image:
        'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80',
    },
    {
      id: 'lottery-checker',
      code: '04',
      title: 'Lottery Checker',
      type: 'Web Utility',
      category: 'Web Apps',
      language: 'TypeScript',
      stack: ['Web Utility', 'TypeScript', 'Web API'],
      tags: ['Web Utility', 'TypeScript', 'Web API'],
      description:
        'Responsive web utility powered by TypeScript and external Web API integration.',
      fullDescription:
        'A fast, mobile-friendly ticket lookup utility built in TypeScript. Fetches structured result data through external Web APIs and presents instant match verification with clean error states.',
      features: [
        'Strongly typed API parsing in TypeScript',
        'Fast ticket matching and clear result state UI',
        'External Web API integration with graceful fallbacks',
        'Mobile-first responsive layout',
      ],
      highlight: 'WEB API',
      badge: 'UTILITY',
      githubUrl: 'https://github.com/haruki-4160/Lottery-Checker',
      image:
        'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80',
    },
    {
      id: 'sryaa',
      code: '05',
      title: 'Sryaa',
      type: 'Discord Chat',
      category: 'AI/ML',
      language: 'Python',
      stack: ['Discord.py', 'APIs', 'Chat Utility'],
      tags: ['Discord.py', 'APIs', 'Chat Utility'],
      description:
        'Interactive conversational Discord bot with context-aware chat utilities and community engagement features.',
      fullDescription:
        'Sryaa brings life and personality into Discord servers with interactive dialogue flows, dynamic REST API integrations, and community engagement minigames designed to boost server interaction and member retention.',
      features: [
        'Context-aware conversational flows and prompts',
        'Third-party REST API integrations for real-time data',
        'Custom server leveling and activity rewards',
        'Smart message command parsing and response caching',
      ],
      highlight: 'CHAT UTILITY',
      badge: 'DISCORD BOT',
      githubUrl: 'https://github.com/haruki-4160',
      image:
        'https://images.unsplash.com/photo-1614680376593-902f749f7ffc?w=1200&q=80',
    },
    {
      id: 'squid-game-website',
      code: '06',
      title: 'Squid Game Website',
      type: 'Event Website',
      category: 'Web Apps',
      language: 'JavaScript',
      stack: ['JavaScript', 'HTML5', 'CSS3', 'Web Audio'],
      tags: ['JavaScript', 'HTML5', 'CSS3', 'Web Audio'],
      description:
        'Immersive event landing page designed with themed animations, sound effects, and interactive registration stages.',
      fullDescription:
        'An immersive, cinematic event landing page built for campus gaming tournaments. Features atmospheric animations, custom web audio triggers, interactive player registration stages, and reactive game countdown timers.',
      features: [
        'Cinematic themed visual styling and glitch animations',
        'Interactive registration forms with client-side validation',
        'Atmospheric ambient audio and interactive sound effects',
        'Fully responsive layout across mobile and ultra-wide displays',
      ],
      highlight: 'EVENT UI',
      badge: 'EVENT WEB',
      githubUrl: 'https://github.com/haruki-4160',
      image:
        'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&q=80',
    },
  ],

  spotlight: {
    id: 'celeste-celune',
    name: 'Celeste / Celune',
    title: 'Celeste & Celune Systems',
    badge: 'COMMUNITY BOTS',
    type: 'Discord Infrastructure',
    language: 'Python',
    description:
      'High-reliability Discord systems featuring AI-assisted tutors, moderation tooling, audio streaming, and automated community workflows.',
    fullDescription:
      'Celeste handles production-grade moderation, async rate-limiting, custom permission hierarchies, raid detection, and audit logging. Celune delivers low-latency FFmpeg voice streaming, dynamic queues, and interactive playback controls. Together they anchor a modular Python / Discord.py bot suite built for real communities.',
    features: [
      'Celeste: automated anti-spam, content filtering & audit logs',
      'Celeste: granular role and permission hierarchies via AsyncIO',
      'Celune: low-latency FFmpeg voice client audio streaming',
      'Celune: dynamic queue, playlist support & stream recovery',
    ],
    tags: ['Discord.py', 'AI Tutors', 'Moderation', 'Automation'],
    stack: ['Python', 'Discord.py', 'AsyncIO', 'FFmpeg', 'SQLite'],
    githubUrl: 'https://github.com/haruki-4160',
    image:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200&q=80',
  },

  links: [
    {
      key: 'github',
      label: 'GitHub',
      sublabel: '@haruki-4160',
      url: 'https://github.com/haruki-4160',
      icon: 'GitHub',
    },
    {
      key: 'linkedin',
      label: 'LinkedIn',
      sublabel: 'ashish-sunil',
      url: 'https://www.linkedin.com/in/ashish-sunil-159503364/',
      icon: 'LinkedIn',
    },
    {
      key: 'discord',
      label: 'Discord',
      sublabel: 'lunar_.ash',
      url: 'https://discord.com/users/1098483466926030869',
      icon: 'Discord',
    },
    {
      key: 'portfolio',
      label: 'Portfolio',
      sublabel: 'vercel.app',
      url: 'https://haruki-portfolio-five.vercel.app/',
      icon: 'Vercel',
    },
    {
      key: 'email',
      label: 'Email',
      sublabel: 'gmail.com',
      url: 'mailto:ashishsunil4160@gmail.com',
      icon: 'Email',
    },
  ],

  footer: {
    left: 'whoami  →  haruki · btech-cse-cybersec',
    right: '© 2026 Ashish Sunil  •  open to collaboration',
  },

  sampleTelemetry: {
    stats: {
      commits: 148,
      pullRequests: 14,
      issues: 9,
      stars: 28,
      repos: 12,
    },
    languages: [
      { name: 'Python', percent: 36 },
      { name: 'TypeScript', percent: 28 },
      { name: 'JavaScript', percent: 20 },
      { name: 'HTML', percent: 10 },
      { name: 'CSS', percent: 6 },
    ],
    streak: {
      total: 164,
      current: 6,
      longest: 21,
      longestStart: 'Sample range',
      longestEnd: 'Live via GitHub',
    },
  },
};

export const LANG_COLOR_MAP = {
  Python: '#9B87F5',
  TypeScript: '#7C93E8',
  JavaScript: '#CBD5E1',
  HTML: '#A5B4FC',
  CSS: '#8A6BE8',
  Shell: '#94A3B8',
  Kotlin: '#B99FF0',
  C: '#9CA3AF',
  'C++': '#A8A2D1',
  Java: '#B4A7D6',
  Rust: '#94A3B8',
  Go: '#A5B4FC',
};
