export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'AI & MCP' | 'Full-Stack' | 'Systems & Cloud' | 'Security & Data';
  year: string;
  description: string;
  problem: string;
  solution: string;
  impact: string;
  image: string;
  stack: string[];
  sourceCodeLink?: string;
}

export interface TechBadge {
  name: string;
  icon?: string;
  tag?: string;
}

export interface QaPrompt {
  id: string;
  question: string;
  answer: string;
  highlight: string;
}

export interface ShowcaseChapter {
  id: string;
  step: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  image: string;
  accent: string;
  metric: string;
}

export const PROFILE = {
  name: 'Harish Thiyagarajan',
  firstName: 'Harish',
  logoUrl: '/images/mylogo.png',
  location: 'Chennai, India',
  availability: 'Open to New Freelance Projects',
  email: 'cseharisht@gmail.com',
  resumePdfUrl: '/Harish_Thiyagarajan_Resume.pdf',
  primaryPortrait: '/images/harish-portrait.jpg',
  casualPortrait: '/images/harish-casual.jpg',
  rotatingRoles: [
    'Open to New Freelance Projects · Chennai',
    'Reverse Engineer & Rebuild Any Application',
    'Software Engineer & QA Automation @ Zoho CRM',
    'Custom MCP & Agentic AI Architect',
  ],
  bio: "Based in Chennai and open to new freelance projects. I reverse engineer applications and rebuild them better, build Custom MCP servers that plug into Agentic AIs like Claude or Antigravity to automate 70% of work on command, and craft smooth 3D web software.",
  extendedBio:
    "Whether it's dissecting an application's internals to rebuild a cleaner zero-cost version, building a universal Custom MCP that connects to any Agentic AI to execute 70% of my actions on command, or scaling cloud communities at Anna University Madurai, I turn repetitive work into effortless automation.",
  metrics: [
    { target: 70, suffix: '%', label: 'Actions Automated', detail: 'Custom MCP for Claude & Antigravity' },
    { target: 2025, display: "GC '25", label: 'Game Changer Rating', detail: 'Outstanding Performer at Zoho' },
    { target: 150, suffix: '+', label: 'Systems Supported', detail: 'Hardware, OS & Cloud community' },
  ],
  socials: [
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/harishthiyagarajan/' },
    { id: 'github', label: 'GitHub', href: 'https://github.com/Harish-T22' },
    { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/qr/ITAQJQYHBQFVI1' },
    { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/harish__thiyagarajan' },
    { id: 'x', label: 'X', href: 'https://twitter.com/Harish_T_' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/harish.tyson.98' },
  ],
  hobbies: [
    'Reverse engineering & rebuilding apps',
    'Automating workflows',
    'Experimenting with Gen AI & MCPs',
    'Linux & VPS administration',
    'PC building & hardware',
    'Building developer tools',
  ],
};

export const IPHONE_SHOWCASE_CHAPTERS: ShowcaseChapter[] = [
  {
    id: 'reverse-eng',
    step: '01 · CORE SUPERPOWER',
    title: 'Reverse Engineer & Rebuild Any App',
    tagline: 'Dissect internals. Eliminate bloat. Ship a cleaner, zero-cost rebuild.',
    description:
      'I inspect existing mobile, web, and enterprise applications—tracing API flows, storage layers, and runtime behavior—to rebuild faster, self-owned alternatives without paid server lock-in.',
    bullets: [
      'Decoded streaming & storage workflows using Gemini AI & REA MCPs for Musify',
      'Zero paid server overhead & zero AI runtime dependency in rebuilt apps',
      'Clean modular architecture with modern TypeScript, Java, or Python stacks',
    ],
    image: '/projects/musify.jpg',
    accent: '#10b981',
    metric: '0 Paid Servers',
  },
  {
    id: 'mcp-automation',
    step: '02 · AGENTIC AI & MCP',
    title: 'Custom MCP & 70% Work Automation',
    tagline: 'Connect any Agentic AI—Claude, Antigravity, or custom agents—to execute work on command.',
    description:
      'I built a universal Custom Model Context Protocol (MCP) server that plugs into any Agentic AI assistant so it can execute 70% of my recurring workflow actions autonomously on command.',
    bullets: [
      'Compatible with Agentic AI clients like Claude & Antigravity via standard MCP tools',
      'Automates 70% of repetitive daily operational and release tasks on command',
      'Paired with Mass Action utilities & earned Zoho’s Game Changer (GC) Rating 2025',
    ],
    image: '/projects/zoho-mcp.jpg',
    accent: '#f5b942',
    metric: '70% Automated',
  },
  {
    id: 'fullstack-3d',
    step: '03 · INTERACTIVE SOFTWARE',
    title: 'Full-Stack, Voice DB & 3D WebGL',
    tagline: 'Fluid interfaces backed by secure APIs and real-time data pipelines.',
    description:
      'From voice-to-SQL database assistants and AES encrypted search engines to React 19 + Three.js interactive web apps and low-latency video rooms.',
    bullets: [
      'Voice Interactive MySQL querying & OpenAI ChatBot (SmartDB)',
      'AES + N-Grams + Jaccard fuzzy search over encrypted datasets',
      'React 19, TypeScript, Three.js, Framer Motion & Cloudflare Workers',
    ],
    image: '/projects/smartdb.jpg',
    accent: '#38bdf8',
    metric: 'Full-Stack + 3D',
  },
  {
    id: 'cloud-systems',
    step: '04 · CLOUD & LEADERSHIP',
    title: 'AWS Cloud Captain & Private Cloud Systems',
    tagline: 'Hands-on infrastructure from bare-metal hardware to cloud communities.',
    description:
      'Founded the AWS Cloud Club at Anna University Madurai, engineered a 4-tier Private Cloud VPN management platform at NIC India, and supported 150+ systems.',
    bullets: [
      'AWS Cloud Club Founder & Captain (C3) + AWS re:Invent re:Cap Speaker',
      'NIC India Software Intern: 4-tier Private Cloud VPN token governance',
      'GDG Madurai & GDG Cloud Madurai Volunteer Coordinator',
    ],
    image: '/projects/nic-vpn.svg',
    accent: '#818cf8',
    metric: '150+ Systems',
  },
];

export const QA_PROMPTS: QaPrompt[] = [
  {
    id: 'reveng',
    question: 'How do you reverse engineer & rebuild apps?',
    highlight: 'Analyze internals · Clean rebuild · Zero bloat',
    answer:
      'I inspect app architecture, API endpoints, and client-side workflows to understand exactly how data flows—then rebuild a clean, modern, self-hosted or zero-server version (like Musify backed by Google Drive with zero paid servers or runtime AI cost).',
  },
  {
    id: 'zoho',
    question: 'How does your Custom MCP automate 70% of work?',
    highlight: 'Works with Claude, Antigravity & any Agentic AI',
    answer:
      'I built a custom Model Context Protocol (MCP) server that connects to any Agentic AI client—like Claude or Antigravity—exposing tools that execute 70% of my daily workflow actions on command, alongside Mass Action tools and Status Dashboards.',
  },
  {
    id: 'aws',
    question: 'Tell me about your AWS & community work',
    highlight: 'AWS Cloud Club Founder (C3) & Speaker',
    answer:
      'I founded and led the AWS Cloud Club at Anna University Madurai (3rd global cohort), was recognized as AWS College Cloud Champ, spoke at AWS re:Invent re:Cap Madurai, and coordinated volunteers for GDG Madurai & GDG Cloud Madurai.',
  },
  {
    id: 'stack',
    question: 'What is your go-to engineering stack?',
    highlight: 'Python · Java · React · TypeScript · AWS · MCP',
    answer:
      'Across production and personal projects, I work with Python, Java (Android), TypeScript/React, Three.js, PHP, PostgreSQL/MySQL, AWS, Linux VPS, reverse engineering tools, and Agentic AI / Custom MCP tooling.',
  },
];

export const TECH_ROW_ONE: TechBadge[] = [
  { name: 'Reverse Engineering', tag: 'REV' },
  { name: 'Custom MCP', tag: 'MCP' },
  { name: 'React 19', icon: '/tech/reactjs.png' },
  { name: 'TypeScript', icon: '/tech/typescript.png' },
  { name: 'JavaScript', icon: '/tech/javascript.png' },
  { name: 'Tailwind CSS', icon: '/tech/tailwind.png' },
  { name: 'Three.js / WebGL', tag: '3D' },
  { name: 'Python', tag: 'PY' },
];

export const TECH_ROW_TWO: TechBadge[] = [
  { name: 'Java / Android', icon: '/tech/java1.png' },
  { name: 'PostgreSQL', icon: '/tech/postgresql1.png' },
  { name: 'MySQL', icon: '/tech/mysql1.png' },
  { name: 'AWS Cloud', tag: 'AWS' },
  { name: 'Git & GitHub', icon: '/tech/git.png' },
  { name: 'Linux & VPS', icon: '/tech/docker.png' },
  { name: 'PHP & Flask', tag: 'API' },
  { name: 'HTML5 / CSS3', icon: '/tech/html.png' },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Reverse Eng. & Agentic AI',
    accent: 'emerald',
    items: [
      { name: 'Reverse Engineer & Rebuild Apps', pct: 94 },
      { name: 'Custom MCP Servers', pct: 95 },
      { name: 'Agentic AI & Prompting', pct: 92 },
      { name: 'QA & Release Automation', pct: 94 },
    ],
  },
  {
    title: 'Languages & Full-Stack',
    accent: 'indigo',
    items: [
      { name: 'Python / Flask / OpenAI', pct: 90 },
      { name: 'React / TypeScript / Three.js', pct: 89 },
      { name: 'Java & Android Apps', pct: 87 },
      { name: 'PHP, C & C++', pct: 85 },
    ],
  },
  {
    title: 'Cloud, Data & Infra',
    accent: 'amber',
    items: [
      { name: 'AWS & Cloud Architecture', pct: 88 },
      { name: 'PostgreSQL & MySQL', pct: 90 },
      { name: 'Linux VPS & Cloudflare Workers', pct: 86 },
      { name: 'Hardware & Networking (150+ PCs)', pct: 92 },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zoho',
    role: 'Member Technical Staff QA (Release Coordinator)',
    organization: 'Zoho Corporation — Zoho CRM',
    location: 'Chennai, India',
    period: 'Jun 2024 – Jul 2026 (2Y 2M)',
    badge: 'Game Changer 2025',
    summary:
      'Led release coordination, end-to-end Workspace testing, and internal AI/MCP automation for Zoho CRM.',
    highlights: [
      'Developed a Custom MCP connectable to any Agentic AI (Claude, Antigravity, etc.) that automated 70% of regular work actions on command.',
      'Built Mass Action tools and Status Tracking Dashboards to eliminate repetitive manual operations.',
      'Delivered customer-prioritized build updates with end-to-end testing across the Zoho Workspace ecosystem.',
      'Received the GC (Game Changer) Rating for Outstanding Performer of 2025.',
    ],
    stack: ['Custom MCP', 'Agentic AI', 'Zoho Workspace', 'QA Automation', 'Dashboards'],
  },
  {
    id: 'nic',
    role: 'Software Developer Intern',
    organization: 'National Informatics Centre (NIC India)',
    location: 'Madurai, India',
    period: 'Aug 2023 – Nov 2023',
    badge: 'Private Cloud GovTech',
    summary:
      'Built a real-time web application for issuing and managing VPN dongles granting access to NIC’s Private Cloud.',
    highlights: [
      'Engineered a responsive backend with 4-tier business logic for token lifecycle, user management, and admin governance.',
      'Implemented live issuance charts and automated PDF generation with PHP, PostgreSQL, jQuery, Chart.js, and FPDF.',
    ],
    stack: ['PHP', 'PostgreSQL', 'jQuery', 'Chart.js', 'FPDF'],
  },
  {
    id: 'community',
    role: 'Founder, AWS Cloud Club Captain (C3) & GDG Coordinator',
    organization: 'AWS Cloud Club · AWS UG Madurai · GDG Madurai',
    location: 'Madurai, India',
    period: '2021 – 2024',
    badge: 'Community Leadership',
    summary:
      'Founded the student-led AWS Cloud Club (3rd global cohort), spoke at AWS re:Invent re:Cap, and led regional tech communities.',
    highlights: [
      'Recognized as AWS College Cloud Champ and selected as AWS Cloud Club Captain (C3).',
      'Speaker at AWS re:Invent re:Cap (AWS User Group Madurai) on AWS Storage, Analytics, and Databases.',
      'Coordinator of Volunteers at GDG Madurai & GDG Cloud Madurai; Placement Trainer at ADA’s Club; Class Representative.',
      'Provided hands-on technical support for 150+ computers at college and won 2nd Prize in Debugging at Kings Engineering College.',
    ],
    stack: ['AWS', 'Public Speaking', 'GDG Madurai', 'Peer Mentoring', 'Hardware & OS'],
  },
  {
    id: 'education',
    role: 'B.E. in Computer Science and Engineering',
    organization: 'Anna University Madurai',
    location: 'Madurai, India',
    period: 'Aug 2020 – May 2024',
    badge: 'CGPA 8.55 / 10',
    summary:
      'Strong academic foundation paired with certifications in Machine Learning and Networking Essentials.',
    highlights: [
      'B.E. CSE CGPA: 8.55 / 10 (Anna University Madurai).',
      'Class XII (Computer Science): 86.3% — AIM Matric. Hr. Sec. School (Mar 2020).',
      'Class X (SSLC): 92.2% — SBV Matric. Hr. Sec. School (Apr 2018).',
    ],
    stack: ['Machine Learning', 'Networking Essentials', 'Algorithms', 'DBMS'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'custom-mcp',
    name: 'Universal Custom MCP Server',
    subtitle: 'Agentic AI Automation Engine (Claude · Antigravity)',
    category: 'AI & MCP',
    year: '2025',
    description:
      'Custom Model Context Protocol (MCP) server engineered to plug into any Agentic AI—like Claude or Antigravity—so it executes 70% of my daily work actions on command.',
    problem:
      'Daily engineering and operational workflows required jumping across multiple dashboards, running repetitive mass updates, and executing manual multi-step actions.',
    solution:
      'Built a modular Custom MCP server exposing structured tool endpoints so any MCP-compatible Agentic AI (Claude, Antigravity, etc.) can authenticate, orchestrate tasks, and trigger Mass Actions directly from natural-language commands.',
    impact:
      'Automated 70% of my regular manual actions on command and contributed to winning the 2025 Game Changer (GC) Rating.',
    image: '/projects/zoho-mcp.jpg',
    stack: ['Custom MCP', 'Claude / Antigravity', 'Agentic AI', 'Workflow Automation', 'Mass Actions'],
  },
  {
    id: 'musify',
    name: 'Musify',
    subtitle: 'Reverse-Engineered & Rebuilt Music Streaming App',
    category: 'Systems & Cloud',
    year: '2025',
    description:
      'Spotify-inspired Android music player backed by Google Drive for free cloud streaming, offline playback, favorites, and zero paid servers.',
    problem:
      'Streaming personal music libraries across devices typically requires paid hosting or subscription lock-in.',
    solution:
      'Reverse-engineered streaming mechanics and rebuilt an Android app powered by Google Drive API, accelerated with Gemini AI and REA MCPs during build time with zero runtime AI dependency.',
    impact:
      'Zero paid servers and zero runtime AI costs while delivering smooth offline and cloud playback.',
    image: '/projects/musify.jpg',
    stack: ['Android (Java)', 'Reverse Engineering', 'Google Drive API', 'Gemini AI', 'REA MCPs'],
  },
  {
    id: 'smartdb',
    name: 'SmartDB',
    subtitle: 'ChatBot + Voice-Interactive Database',
    category: 'AI & MCP',
    year: '2024',
    description:
      'Python & Flask conversational assistant combining OpenAI replies with spoken command recognition that generates and runs MySQL queries.',
    problem:
      'Quickly querying relational databases slows down non-technical users and hands-free workflows.',
    solution:
      'Built a command-parsing algorithm with SpeechRecognition, Flask, OpenAI API, MySQL, and pyttsx3 voice responses.',
    impact:
      'Hands-free voice-to-SQL execution paired with conversational Q&A.',
    image: '/projects/smartdb.jpg',
    stack: ['Python', 'Flask', 'MySQL', 'OpenAI API', 'SpeechRecognition', 'pyttsx3'],
    sourceCodeLink: 'https://github.com/Harish-T22/SmartDB',
  },
  {
    id: 'zentricflow',
    name: 'ZentricFlowSystems',
    subtitle: 'Interactive 3D WebGL & Serverless API',
    category: 'Full-Stack',
    year: '2025',
    description:
      'Consultancy web architecture combining interactive 3D WebGL scenes, scroll choreography, and a Zod-validated Cloudflare Workers contact API.',
    problem:
      'Needed an expressive 3D web interface backed by secure, bot-resistant serverless lead delivery.',
    solution:
      'Engineered a multi-page React 19 + TypeScript + Three.js application with Framer Motion and a Cloudflare Workers API with Zod validation and anti-bot checks.',
    impact:
      'Fast responsive UI paired with type-safe serverless email delivery and dynamic SEO.',
    image: '/projects/zentricflow.svg',
    stack: ['React 19', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Cloudflare Workers', 'Zod'],
  },
  {
    id: 'visual-unity',
    name: 'Visual Unity',
    subtitle: 'Low-Latency Video Conferencing App',
    category: 'Full-Stack',
    year: '2024',
    description:
      'Real-time video conferencing web app built with React, Redux, Firebase, Elastic UI, ZegoCloud API, and Google OAuth.',
    problem:
      'Browser video rooms often struggle with latency and multi-step onboarding friction.',
    solution:
      'Integrated ZegoCloud real-time media rooms with Redux state sync, Firebase backend, Elastic UI, and Google OAuth.',
    impact:
      'Smooth, low-latency multi-participant rooms with instant authentication.',
    image: '/projects/visual-unity.jpg',
    stack: ['React.js', 'TypeScript', 'Firebase', 'Redux', 'Elastic UI', 'ZegoCloud API', 'Google OAuth'],
    sourceCodeLink: 'https://github.com/Harish-T22/Video-Conference-App-React',
  },
  {
    id: 'fuzzy-search',
    name: 'Fuzzy Multi-Keyword Search',
    subtitle: 'Encrypted Cloud Data Retrieval',
    category: 'Security & Data',
    year: '2024',
    description:
      'Secure search system enabling typo-tolerant multi-keyword queries over AES-encrypted files using N-Grams and Jaccard scoring.',
    problem:
      'Standard encrypted search breaks on typos or multi-keyword queries without exposing plaintext data.',
    solution:
      'Combined AES encryption with N-Gram tokenization and Jaccard similarity coefficient ranking in PHP & MySQL.',
    impact:
      'Accurate, confidentiality-preserving fuzzy retrieval over encrypted records.',
    image: '/projects/fuzzy-search.jpg',
    stack: ['PHP', 'MySQL', 'AES Encryption', 'N-Grams', 'Jaccard Coefficient'],
    sourceCodeLink: 'https://github.com/Harish-T22/Fuzzy-Multi-keyword-Search-over-Encrypted-Data',
  },
  {
    id: 'nic-vpn',
    name: 'Private Cloud VPN Issuance System',
    subtitle: 'NIC India 4-Tier Token Governance',
    category: 'Systems & Cloud',
    year: '2023',
    description:
      'Real-time web platform built at NIC India for issuing and auditing VPN dongles accessing Private Cloud with 4-tier business logic.',
    problem:
      'Government Private Cloud VPN dongle distribution required strict multi-tier approvals and reporting.',
    solution:
      'Built a PHP & PostgreSQL backend enforcing 4-tier user/admin token logic with Chart.js analytics and FPDF reports.',
    impact:
      'Streamlined hardware token issuance and audit visibility.',
    image: '/projects/nic-vpn.svg',
    stack: ['PHP', 'PostgreSQL', 'jQuery', 'Chart.js', 'FPDF'],
  },
];

export const HONORS_AND_CERTS = [
  {
    title: 'Game Changer (GC) Rating 2025',
    issuer: 'Zoho Corporation',
    detail: 'Outstanding Performer award for automating 70% of regular manual workflows.',
  },
  {
    title: 'AWS Cloud Club Founder & Captain (C3)',
    issuer: 'Amazon Web Services · 3rd Global Cohort',
    detail: 'Recognized as AWS College Cloud Champ and Speaker at AWS re:Invent re:Cap Madurai.',
  },
  {
    title: 'GDG Madurai Volunteer Coordinator',
    issuer: 'GDG Madurai & GDG Cloud Madurai',
    detail: 'Organized technical seminars, cloud labs, and Placement Training via ADA’s Club.',
  },
  {
    title: '2nd Prize — Debugging Contest',
    issuer: 'Kings Engineering College + ML & Networking Certs',
    detail: 'Certified in Machine Learning & Networking Essentials; supported 150+ campus PCs.',
  },
];
