/**
 * Skills & Technologies organized into 6 categories.
 * Note on proficiency levels:
 * Set `level` (0–100) only when it reflects your verified proficiency.
 * By default `level` is null so no fabricated percentages are displayed.
 */

export const SKILL_CATEGORIES = [
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Full-stack applications, APIs & databases',
    accent: 'blue',
    items: [
      { name: 'React.js', level: null },
      { name: 'JavaScript', level: null },
      { name: 'Node.js', level: null },
      { name: 'Express.js', level: null },
      { name: 'NestJS', level: null },
      { name: 'MySQL', level: null },
      { name: 'HTML', level: null },
      { name: 'CSS', level: null },
      { name: 'Tailwind CSS', level: null },
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    subtitle: 'Brand identity & visual communication',
    accent: 'purple',
    items: [
      { name: 'Logo Design', level: null },
      { name: 'Poster Design', level: null },
      { name: 'Social Media Graphics', level: null },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    subtitle: 'Narrative pacing & dynamic motion visuals',
    accent: 'blue',
    items: [
      { name: 'Adobe Premiere Pro', level: null },
      { name: 'Motion Graphics', level: null },
    ],
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    subtitle: 'Modern AI-assisted productivity & creative pipelines',
    accent: 'purple',
    items: [
      { name: 'AI-Assisted Content Creation', level: null },
      { name: 'AI Tools & Workflow Automation', level: null },
    ],
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    subtitle: 'Audience growth, campaigns & brand storytelling',
    accent: 'blue',
    items: [
      { name: 'Social Media Management', level: null },
      { name: 'Digital Advertising', level: null },
      { name: 'Social Media Content Creation', level: null },
    ],
  },
  {
    id: 'ui-ux-engineering',
    title: 'UI/UX & Engineering Workflow',
    subtitle: 'Interface systems, architecture & collaboration',
    accent: 'purple',
    items: [
      { name: 'Responsive UI/UX Design', level: null },
      { name: 'REST API Design', level: null },
      { name: 'Component Architecture', level: null },
      { name: 'Git & GitHub', level: null },
    ],
  },
];
