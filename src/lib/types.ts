export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  email: string;
  location: string;
  available: boolean;
  resumeUrl: string;
  /** Canonical site URL for SEO (no trailing slash) */
  url?: string;
  /** Optional Calendly or scheduling link */
  calendlyUrl?: string;
  /** Show blog link in navigation */
  showBlog?: boolean;
  heroImage?: string;
  heroImageAlt?: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    devto?: string;
  };
}

export interface Stat {
  label: string;
  value: string;
}

export interface SkillItem {
  name: string;
  icon: string;
  level?: number;
  levelLabel?: string;
}

export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
  featured: boolean;
  year: number;
  category: "web" | "mobile" | "oss" | "other";
  type: "professional" | "personal";
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  description: string[];
  tech: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  /** Initials shown when imageUrl is missing */
  avatar: string;
  /** LinkedIn relationship line, e.g. "Worked with Manvir on the same team" */
  relationship: string;
  /** When the recommendation was written, e.g. "March 2024" */
  date?: string;
  /** Link to the recommender's LinkedIn profile */
  linkedInUrl?: string;
  /** Optional profile photo URL */
  imageUrl?: string;
}

export interface About {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  lead: string;
  paragraphs: string[];
  pillars: { label: string; detail: string }[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
  url?: string;
}

export interface Degree {
  id: string;
  title: string;
  institution: string;
  period: string;
  description?: string;
  url?: string;
}

export interface Course {
  id: string;
  title: string;
  platform: string;
  year: string;
  url?: string;
  hours?: string;
}

export interface Credentials {
  degrees: Degree[];
  courses: Course[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  description?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
}

export interface Award {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description?: string;
  /** Path under /public, e.g. /awards/company-award.jpg */
  image?: string;
  imageAlt?: string;
}
