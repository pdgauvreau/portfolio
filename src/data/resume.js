// Single source of truth for the site. Dates are 'YYYY-MM'; `end: null` means ongoing.

export const TODAY = '2026-12';

export const profile = {
  name: 'Paul Gauvreau',
  role: 'Software developer',
  location: 'San Diego, CA',
  email: 'pdgauvreau@gmail.com',
  linkedin: 'https://www.linkedin.com/in/paul-gauvreau/',
  github: 'https://github.com/pdgauvreau',
  resume: 'Paul_Gauvreau_Resume.pdf',
  intro:
    "New grad software developer (B.S. Software Development, University of Utah, December 2026). I ship full-stack and mobile products end to end, run an 18-agent AI team that writes code through pull requests I review, and interned on C#/.NET financial risk systems at Milliman.",
};

export const experience = [
  {
    id: 'milliman',
    track: 'experience',
    org: 'Milliman, Inc.',
    role: 'Software Developer Intern, Financial Risk Management',
    start: '2026-05',
    end: '2026-08',
    impact: 'Cut a trader-facing page from ~15 seconds to ~3.4 seconds and helped a 3-person team ship 3 services in 5 weeks against a 12-week plan.',
    points: [
      'Cut load time on the Milliman Home page used by FRM traders from ~15 seconds to ~3.4 seconds by building a DataCacheT object that cached file statuses locally.',
      'Prevented daytime service downtime by extending a threaded FileSystemWatcher service so new files and file-event rules could be added without a restart.',
      "Wrote markdown context documents for Friday, Milliman's internal coding agent, so it generated services in the team's conventions and reused a codebase of hundreds of thousands of lines.",
      'Worked in C# and .NET (TCP remoting) within a Scrum team using Azure Boards and biweekly sprints.',
    ],
    stack: ['C#', '.NET', 'TCP remoting', 'Azure Boards'],
  },
];

export const earlierExperience = [
  {
    org: 'Catholic Answers',
    role: 'Information Technology Intern',
    when: 'May 2025 – July 2025',
    note: 'Replaced 7 manual reports with one automated Salesforce dashboard for the Marketing and Development directors.',
  },
  {
    org: 'HelloI',
    role: 'Student Developer',
    when: 'Jan 2025 – July 2025',
    note: 'Built a Python desktop app that captures dual-channel audio for transcription, from requirements through deployment.',
  },
];

export const projects = [
  {
    id: 'degreemap',
    track: 'project',
    org: 'DegreeMap',
    role: 'Senior capstone · Front-end developer',
    award: 'Goldman Sachs Choice Award',
    url: 'https://degreemap.netlify.app/',
    start: '2026-08',
    end: '2026-12',
    impact: 'A degree planner for University of Utah students that checks the plan as you build it. Our team won the Goldman Sachs Choice Award.',
    points: [
      'Built the React front end: the plans dashboard, a drag-and-drop plan editor, course search, and prerequisite warnings that explain what to take first.',
      "Added Rate My Professors ratings for each course's recent instructors and led a UI overhaul for the final release.",
      'Worked with a team of four on a FastAPI and Supabase backend that serves the parsed U of U course catalog, auth, and saved plans.',
      'Received the Goldman Sachs Choice Award for the project in December 2026.',
    ],
    stack: ['React', 'Vite', 'FastAPI', 'Supabase'],
  },
  {
    id: 'tateai',
    track: 'project',
    org: 'TateAI',
    role: 'AI study assistant',
    url: 'https://tate-ai-lovat.vercel.app/',
    start: '2026-09',
    end: '2026-09',
    impact: "A voice-first AI tutor that answers from a student's own course material, with Stripe subscriptions built and running in test mode.",
    points: [
      "Built and deployed a voice-first AI tutor that answers from each student's own course material.",
      'Verified Stripe webhook signatures and re-read subscription state on each event so duplicate or out-of-order events cannot corrupt billing.',
      'Secured user data with Supabase auth and row-level security, and metered every Claude call against daily and monthly cost limits by plan.',
    ],
    stack: ['TypeScript', 'React', 'Supabase', 'Stripe', 'Claude API'],
  },
  {
    id: 'animus',
    track: 'project',
    org: 'Animus',
    role: 'Social wellness challenge app',
    when: '2026 – Present',
    impact: 'A fantasy league for self-improvement: friends compete in two-week seasons by completing a daily ritual, with photo proof.',
    points: [
      'Built a React Native app where friends compete in daily health challenges with photo proof; submitted to Google Play for launch review.',
      'Automated seasons with a Postgres cron job that calls a Supabase edge function every 15 minutes.',
      'Wrote a documented 23-check test of the permissions model.',
      'Built with Claude Code through my agent team: builders open pull requests, a reviewer checks them, and I merge.',
    ],
    stack: ['React Native', 'Expo', 'Supabase', 'Postgres'],
  },
  {
    id: 'agents',
    track: 'project',
    org: 'Agent team',
    role: '18-agent engineering and marketing system',
    when: '2026 – Present',
    impact: 'An AI team that writes code through pull requests I review, and markets what it builds.',
    points: [
      'Designed and run 18 single-purpose AI agents: an orchestrator routes each request to a project lead, who splits work among builders, reviewers, and specialists.',
      'Two engineering teams (Animus and Bookshelf) where builder agents call Claude Code to open pull requests on GitHub, a reviewer agent checks each one, and nothing merges without my sign-off.',
      'A marketing team (strategy, research, copy, design, and posting agents) that ships 3-4 posts a week.',
      'Rebuilt the first, unstructured version into this role-based design, which cut wasted token spend and made output far more accurate and easier to manage.',
    ],
    stack: ['Claude Code', 'Grok', 'GitHub', 'Expo EAS'],
  },
];

export const education = {
  school: 'University of Utah',
  degree: 'B.S. Software Development',
  when: 'December 2026',
  coursework: [
    'Computer Security',
    'Modern Cryptology',
    'Database Systems',
    'Mobile App Development',
    'Human-Centered Design',
    'Senior Capstone',
  ],
};

export const skills = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'SQL'] },
  { label: 'Web and backend', items: ['React', 'React Native', 'Node.js', '.NET', 'Postgres', 'Supabase', 'Stripe', 'Vercel'] },
  { label: 'AI and tools', items: ['Claude API', 'Claude Code', 'Multi-agent orchestration', 'Git', 'GitHub', 'Expo EAS', 'Figma'] },
];

export const about = [
  "I like owning a problem end to end, from how something should behave to the code that ships it. At Milliman that meant production C# inside a large codebase traders use every day.",
  'On DegreeMap it meant the whole front end of a team capstone, which won the Goldman Sachs Choice Award. On TateAI and Animus it means shipping real products with payments, auth, and scheduled jobs.',
  "Most of my side projects are built with an AI agent team I designed: agents open pull requests through Claude Code, and I review and merge. I'm looking for a new grad software developer role where I can keep building things people use.",
];
