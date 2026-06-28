import type {
  About,
  Award,
  BlogPost,
  Credentials,
  Experience,
  Project,
  SiteConfig,
  SkillCategory,
  Stat,
  Testimonial,
} from "./types";

import site from "@/content/site.json";
import about from "@/content/about.json";
import stats from "@/content/stats.json";
import skills from "@/content/skills.json";
import projects from "@/content/projects.json";
import experience from "@/content/experience.json";
import testimonials from "@/content/testimonials.json";
import credentials from "@/content/credentials.json";
import blog from "@/content/blog.json";
import awards from "@/content/awards.json";

export function getSiteConfig(): SiteConfig {
  return site as SiteConfig;
}

export function getAbout(): About {
  return about as About;
}

export function getStats(): Stat[] {
  return stats as Stat[];
}

export function getSkills(): SkillCategory[] {
  return skills as SkillCategory[];
}

export function getProjects(): Project[] {
  return projects as Project[];
}

export function getExperience(): Experience[] {
  return experience as Experience[];
}

export function getTestimonials(): Testimonial[] {
  return testimonials as Testimonial[];
}

export function getCredentials(): Credentials {
  return credentials as Credentials;
}

export function getBlogPosts(): BlogPost[] {
  return blog as BlogPost[];
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getAwards(): Award[] {
  return awards as Award[];
}

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Awards", href: "#awards" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
] as const;

export function showBlogInNav(): boolean {
  const site = getSiteConfig();
  return site.showBlog !== false && getBlogPosts().length > 0;
}
