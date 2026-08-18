// Seed data loaded into localStorage the first time the app runs.
// Add more projects from the site itself via the "Add Project" button —
// you normally shouldn't need to edit this file after the first run.
export const initialProjects = [
  {
    id: 'project-ai-business-validator',
    title: 'AI Business Idea Validator & Multi-Agent Research Assistant',
    shortDescription:
      'An AI-powered platform that evaluates business ideas through market research, competitor analysis, SWOT analysis and AI-generated recommendations.',
    fullDescription:
      'An AI-powered business idea validation platform built as a multi-agent research assistant. The application analyzes business ideas through market research, competitor analysis, SWOT analysis, summarization and recommendations to help users make more informed business decisions.',
    image: '',
    category: 'AI / Full-Stack',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Claude API', 'Tavily API'],
    features: [
      'AI-powered business idea analysis',
      'Market research',
      'Competitor analysis',
      'SWOT analysis',
      'AI-generated summaries',
      'AI recommendations',
      'Multi-agent workflow',
      'REST APIs',
      'MongoDB persistence',
    ],
    liveUrl: 'https://your-live-demo-url.example.com',
    githubUrl: 'https://github.com/your-username/your-repo',
    date: '2025-01',
    featured: true,
  },
];

export default initialProjects;
