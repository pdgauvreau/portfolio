// The agent team as a node diagram for SystemDiagram. Coordinates are in its 420×240 viewBox.
// Counts and roles follow the résumé: 18 agents, an orchestrator, project leads, specialists.

export const agentNodes = [
  {
    id: 'me',
    label: 'Me',
    tag: 'final sign-off',
    x: 50,
    y: 120,
    about: 'Every request starts with me, and nothing merges, posts, or goes outside without my sign-off. No agent can approve its own work.',
  },
  {
    id: 'orchestrator',
    label: 'Orchestrator',
    tag: 'routes requests',
    core: true,
    x: 152,
    y: 120,
    about:
      'Routes each request to the right project lead. A meta-agent designs and deploys new agents and keeps the routing up to date.',
  },
  {
    id: 'leads',
    label: 'Project leads',
    x: 262,
    y: 120,
    stack: [50, 120, 190],
    stackLabels: ['Animus lead', 'Bookshelf lead', 'Marketing lead'],
    about:
      'Each lead splits the work among its team. Two engineering teams build the Animus and Bookshelf apps; the marketing team ships 3-4 posts a week across Instagram, TikTok, and X.',
  },
  {
    id: 'specialists',
    label: 'Specialists',
    tag: 'build · review · post',
    x: 370,
    y: 120,
    about:
      'Builder agents call Claude Code to open pull requests on GitHub, and a reviewer agent checks each one before it reaches me. Marketing has a researcher, copywriter, designer, and posting agents.',
  },
];

export const agentEdges = [
  { from: [50, 120], to: [152, 120], c: [101, 120], nodes: ['me', 'orchestrator'], back: true },
  { from: [152, 120], to: [262, 50], c: [207, 50], nodes: ['orchestrator', 'leads'] },
  { from: [152, 120], to: [262, 120], c: [207, 120], nodes: ['orchestrator', 'leads'] },
  { from: [152, 120], to: [262, 190], c: [207, 190], nodes: ['orchestrator', 'leads'] },
  { from: [262, 50], to: [370, 120], c: [316, 50], nodes: ['leads', 'specialists'], back: true },
  { from: [262, 120], to: [370, 120], c: [316, 120], nodes: ['leads', 'specialists'], back: true },
  { from: [262, 190], to: [370, 120], c: [316, 190], nodes: ['leads', 'specialists'], back: true },
];
