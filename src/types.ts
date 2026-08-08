export interface SocialLink {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  title: string;
  tagline: string;
  location: string;
  email: string;
  socials: SocialLink[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate: string | 'Present';
  location: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  tags: string[];
  url?: string;
  repoUrl?: string;
}

export interface Education {
  institution: string;
  credential: string;
  startDate: string;
  endDate: string;
}

export interface ResumeData {
  profile: Profile;
  skillGroups: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
}
