export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveUrl: string;
  githubUrl: string;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Education {
  period: string;
  degree: string;
  institution: string;
  description: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Amal Ruby',
    description: 'A modern web application built with focus on performance and user experience.',
    image: 'https://picsum.photos/seed/amalruby/800/600',
    tags: ['React', 'Tailwind', 'Motion'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
  {
    id: '2',
    title: 'Douae Elandalosy',
    description: 'Elegant digital solution showcasing creative design and functional code.',
    image: 'https://picsum.photos/seed/douae/800/600',
    tags: ['JavaScript', 'CSS3', 'HTML5'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
  {
    id: '3',
    title: 'Maroc Safariyat',
    description: 'A travel-focused platform for exploring the beauty of Morocco.',
    image: 'https://picsum.photos/seed/maroc/800/600',
    tags: ['React', 'Tailwind', 'API'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
  {
    id: '4',
    title: 'Portfolio v1',
    description: 'Previous iteration of my professional portfolio with unique design elements.',
    image: 'https://picsum.photos/seed/portv1/800/600',
    tags: ['HTML', 'Bootstrap', 'JS'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
  {
    id: '5',
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive dashboard for managing online store operations.',
    image: 'https://picsum.photos/seed/dash/800/600',
    tags: ['React', 'Recharts', 'Tailwind'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
  {
    id: '6',
    title: 'Task Manager',
    description: 'Efficient task management tool with real-time updates and intuitive UI.',
    image: 'https://picsum.photos/seed/tasks/800/600',
    tags: ['React', 'Firebase', 'Motion'],
    liveUrl: '#',
    githubUrl: 'https://github.com/bilalnainia',
  },
];

export const SKILLS: Skill[] = [
  { name: 'HTML5', icon: 'FileCode' },
  { name: 'CSS3', icon: 'Palette' },
  { name: 'JavaScript ES6+', icon: 'Code2' },
  { name: 'React', icon: 'Atom' },
  { name: 'Tailwind CSS', icon: 'Wind' },
  { name: 'Bootstrap', icon: 'Layout' },
  { name: 'Git', icon: 'GitBranch' },
  { name: 'GitHub', icon: 'Github' },
  { name: 'VS Code', icon: 'Code' },
  { name: 'Antigravity', icon: 'Zap' },
];

export const EDUCATION: Education[] = [
  {
    period: '2025 - Present',
    degree: 'Web Development',
    institution: 'Wings Tech Center - Nouaceur',
    description: 'Training in modern web technologies including HTML, CSS, and JavaScript.',
  },
  {
    period: '2025 - Present',
    degree: 'University Student (Management)',
    institution: 'Hassan II University - Casablanca',
    description: 'First-year student majoring in Management focusing on economics, accounting, and business administration.',
  },
  {
    period: '2024 - 2025',
    degree: 'Baccalaureate Degree (Physical Sciences)',
    institution: 'Taha Hussein High School',
    description: 'Obtained Baccalaureate in Physical Sciences.',
  },
];
