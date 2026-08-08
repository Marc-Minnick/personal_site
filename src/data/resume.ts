import type { ResumeData } from '../types';

// Fill in your own details below — this is the single source of truth
// for everything rendered on the page.
export const resumeData: ResumeData = {
  profile: {
    name: 'Marc Minnick',
    title: 'Technical Support Engineer / Automation Engineer',
    tagline: 'I build reliable, well-tested software and enjoy working across the stack.',
    location: 'Philadelphia, PA',
    email: 'marcminnick@outlook.com',
    socials: [
      { label: 'GitHub', url: 'https://github.com/your-handle' },
      { label: 'LinkedIn', url: 'https://linkedin.com/in/your-handle' },
    ],
  },

  skillGroups: [
    {
      category: 'Languages',
      skills: ['PowerShell','Python', 'JavaScript', 'TypeScript', 'SQL'],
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
      company: 'Susquehanna International Group',
      role: 'Technical Support Engineer / Automation Engineer',
      startDate: '2023',
      endDate: 'Present',
      location: 'Bala Cynwyd, PA',
      highlights: [
        'Breakthrough in automating repetitive tasks, resulting in a 30% increase in team efficiency.',
        'Developed and maintained internal tools using PowerShell and Python, enhancing workflow and reducing manual errors.',
        'Collaborated with cross-functional teams to implement new features and resolve technical issues, improving overall product quality.',
      ],
    },
    {
      company: 'Wisler Pearlstine, LLP',
      role: 'IT Support Specialist',
      startDate: '2020',
      endDate: '2023',
      location: 'Blue Bell, PA',
      highlights: [
        'Provided technical support to staff and clients, resolving issues promptly and maintaining high satisfaction levels.',
        'Managed and maintained IT infrastructure, including servers, networks, and software applications.',
        'Implemented security protocols and best practices, reducing the risk of data breaches and ensuring compliance with industry standards.',
      ],
    }
  ],

  projects: [
    {
      name: 'Personal Portfolio Website',
      description: 'A personal website to showcase my projects and skills, built with React and Tailwind CSS.',
      tags: ['TypeScript', 'React', 'Tailwind CSS', 'Vite'],
      url: 'https://example.com',
      repoUrl: 'https://github.com/your-handle/project',
    },
  ],

  education: [
    {
      institution: 'Kutztown University of Pennsylvania',
      credential: 'B.S. in Computer Science'
    },
  ],
};
