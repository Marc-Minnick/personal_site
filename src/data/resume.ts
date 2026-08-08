import type { ResumeData } from '../types';

// Fill in your own details below — this is the single source of truth
// for everything rendered on the page.
export const resumeData: ResumeData = {
  profile: {
    name: 'Marc Minnick',
    title: 'Software Engineer',
    tagline: 'I build reliable, well-tested software and enjoy working across the stack.',
    location: 'Your City, ST',
    email: 'marcminnick@outlook.com',
    socials: [
      { label: 'GitHub', url: 'https://github.com/your-handle' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/your-handle' },
    ],
  },

  skillGroups: [
    {
      category: 'Languages',
      skills: ['TypeScript', 'JavaScript', 'Python', 'SQL'],
    },
    {
      category: 'Frontend',
      skills: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS'],
    },
    {
      category: 'Backend & Tools',
      skills: ['Node.js', 'Git', 'Docker', 'REST APIs'],
    },
  ],

  experience: [
    {
      company: 'Company Name',
      role: 'Job Title',
      startDate: '2023',
      endDate: 'Present',
      location: 'City, ST',
      highlights: [
        'Describe a key responsibility or achievement.',
        'Quantify impact where possible (e.g. reduced load time by 40%).',
      ],
    },
  ],

  projects: [
    {
      name: 'Project Name',
      description: 'A short description of what the project does and why it matters.',
      tags: ['TypeScript', 'React'],
      url: 'https://example.com',
      repoUrl: 'https://github.com/your-handle/project',
    },
  ],

  education: [
    {
      institution: 'University Name',
      credential: 'B.S. in Computer Science',
      startDate: '2016',
      endDate: '2020',
    },
  ],
};
