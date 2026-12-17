export interface SocialLinks {
  facebook: string;
  twitter: string;
  linkedin: string;
  github: string;
  website: string;
}

export interface Information {
  name: string;
  title: string;
  tagline: string;
  aboutContent: string;
  phone: string;
  email: string;
  address: string;
  nationality: string;
  language: string;
  freelanceStatus: string;
  availability: string;
  photoUrl: string;
  socialLinks: SocialLinks;
  cvfile: string;
}

export interface Service {
  title: string;
  icon: string;
  details: string;
}

export interface Skill {
  title: string;
  value: number;
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface Review {
  id: number;
  content: string;
  author: { name: string; designation: string };
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  techStack: string[];
  imageUrl?: string;
  accent?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  highlights?: string[];
  detail?: ProjectDetail;
}

export interface ProjectDetail {
  overview: string;
  role: string;
  techStackTable: { layer: string; technologies: string }[];
  keyFeatures: string[];
  architectureHighlights?: string[];
  scaleMetrics?: { label: string; value: string }[];
  deploymentUrl?: string;
}

export interface WorkExperience {
  id: number;
  year: string;
  position: string;
  company: string;
  details: string;
}

export interface EducationExperience {
  id: number;
  year: string;
  graduation: string;
  university: string;
  details: string;
}

export interface ContactInfo {
  phoneNumbers: string[];
  emailAddress: string[];
  address: string;
}
