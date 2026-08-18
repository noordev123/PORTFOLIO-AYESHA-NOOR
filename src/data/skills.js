// Icon values map to lucide-react component names (see components/IconRegistry.js).
export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'MonitorSmartphone',
    skills: [
      { name: 'React.js', icon: 'Atom' },
      { name: 'JavaScript', icon: 'FileCode2' },
      { name: 'HTML5', icon: 'FileCode' },
      { name: 'CSS3', icon: 'Paintbrush' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'Node.js', icon: 'Hexagon' },
      { name: 'Express.js', icon: 'Route' },
      { name: 'REST APIs', icon: 'Plug' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: [{ name: 'MongoDB', icon: 'Leaf' }],
  },
  {
    id: 'ai-tools',
    title: 'AI & Tools',
    icon: 'Sparkles',
    skills: [
      { name: 'Claude API', icon: 'Bot' },
      { name: 'Tavily API', icon: 'Search' },
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'Github' },
      { name: 'Postman', icon: 'Send' },
    ],
  },
];

export default skillCategories;
