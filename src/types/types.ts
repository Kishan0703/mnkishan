import { IconType } from "react-icons";

export type DoodleProps = {
  src: string;
  width: number;
  x: number;
  y: number;
  rotation?: number;
  opacity?: number;
  zIndex?: number;
  className?: string;
  alt?: string;
};

export type TagProps = {
  text: string;
};

export interface SkillEntry {
  key: string;
  title: string;
  tech: string[];
  achievements: string[];
  photo: {
    src: string;
    size: number;
    rotation: number;
    defaultX: number;
    defaultY: number;
    orientation: "landscape" | "portrait";
    caption: string;
  };
}

export interface Project {
  id: number;
  title: string;
  tagline?: string;
  description: string;
  image: string;

  technologies: Technology[];

  github?: string | null;
  demo?: string;

  achievements: string[];
}

export interface Technology {
  name: string;
  icon: IconType;
  color: string;
}

export interface Experience {
  company: string;
  role: string;

  logo: string;

  from: string;
  to: string;
  location: string;

  description: string[];

  technologies: Technology[];

  github?: string;
  demo?: string;
}

export interface OpenSourceContribution {
  title: string;
  tagline: string;

  period: string;

  description: string[];

  technologies: Technology[];

  github?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  tagline?: string;
  /** Short summary shown on the blog card. */
  summary: string;
  /** Link to the original published article. */
  url: string;
  /** Cover image (local path under /public or absolute URL). */
  coverImage: string;
  /** Publication date, e.g. "Nov 18, 2026". */
  publishedAt: string;
  tags: string[];
  readingTime?: string;
  achievements: string[];
}

/** Technology identified by name only — safe to serialise to JSON. */
export interface TechRef {
  name: string;
}

export interface Ability {
  title: string;
  subtitle: string;
  level: number;
}

export interface Stats {
  projects: number;
  githubContributions: number;
}

export interface AboutData {
  goal: string;
  abilities: Ability[];
  stats: Stats;
}
