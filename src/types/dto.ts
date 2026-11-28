import { PortableTechnology } from "@/lib/content/tech-names";

/**
 * JSON-safe DTOs for the public portfolio API.
 *
 * The live content model carries React icon components, which cannot be
 * serialised to JSON. These shapes drop the component and keep the registry key
 * so the client can re-attach it.
 */

export type PortableProject = {
  id: number;
  title: string;
  tagline?: string;
  description: string;
  image: string;
  technologies: PortableTechnology[];
  github?: string | null;
  demo?: string;
  achievements: string[];
};

export type PortableExperience = {
  company: string;
  role: string;
  logo: string;
  from: string;
  to: string;
  location: string;
  description: string[];
  technologies: PortableTechnology[];
  github?: string;
  demo?: string;
};

export type PortableContribution = {
  title: string;
  tagline: string;
  period: string;
  description: string[];
  technologies: PortableTechnology[];
  github?: string;
};

export type PortableBlogPost = {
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
};
