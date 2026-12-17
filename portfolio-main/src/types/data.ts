export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  location: string;
  profileImage: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ProjectHighlight {
  icon: string;
  label: string;
  detail: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  tech: string;
  description: string;
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  challenges: string[];
  features: string[];
  infrastructure: string[];
  outcomes: string[];
  architecture: ArchitectureNode[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category?: string;
  categories?: string[];
  description: string;
  techStack: string[];
  liveUrl?: string;
  websiteUrl?: string;
  downloadUrl?: string;
  downloadLabel?: string;
  githubUrl?: string;
  npmUrl?: string;
  image: string;
  deviceFrame?: boolean;
  featured: boolean;
  disabled?: boolean;
  highlights?: ProjectHighlight[];
  caseStudy?: ProjectCaseStudy;
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  image: string;
  category?: string;
  credentialId?: string;
  verifyUrl?: string;
  pdfUrl?: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  website?: string;
  highlights: string[];
  techUsed: string[];
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: string;
  usedIn?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  avatar?: string;
  profileUrl?: string;
}

export interface SiteConfig {
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
  coverImage?: string;
  published: boolean;
}

export interface BlogPostFull extends BlogPostMeta {
  content: string;
  wordCount: number;
}
