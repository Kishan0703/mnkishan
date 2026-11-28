/**
 * Serializable shapes for the admin-editable content store.
 *
 * The live portfolio data uses React components (technology icons), which cannot
 * be written to JSON. These types store technology by *name* only, and the DAL
 * (`src/lib/content/store.ts`) maps the names back to icon components.
 */
import { Ability } from "@/types/types";

export interface StoredProject {
  id: number;
  title: string;
  tagline?: string;
  description: string;
  image: string;
  technologies: string[];
  github?: string | null;
  demo?: string;
  achievements: string[];
}

export interface StoredExperience {
  id: number;
  company: string;
  role: string;
  logo: string;
  from: string;
  to: string;
  location: string;
  description: string[];
  technologies: string[];
  github?: string;
  demo?: string;
}

export interface StoredContribution {
  id: number;
  title: string;
  tagline: string;
  period: string;
  description: string[];
  technologies: string[];
  github?: string;
}

export interface StoredBlogPost {
  id: number;
  title: string;
  tagline?: string;
  summary: string;
  url: string;
  coverImage: string;
  publishedAt: string;
  tags: string[];
  readingTime?: string;
  achievements: string[];
}

export interface StoredAbout {
  goal: string;
  abilities: Ability[];
  stats: {
    projects: number;
    githubContributions: number;
  };
}

export interface StoredContent {
  version: number;
  projects: StoredProject[];
  experiences: StoredExperience[];
  contributions: StoredContribution[];
  posts: StoredBlogPost[];
  about: StoredAbout;
}
