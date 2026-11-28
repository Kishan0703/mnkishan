import { promises as fs } from "node:fs";
import path from "node:path";
import { cache } from "react";

import {
  AboutData,
  BlogPost,
  Experience,
  OpenSourceContribution,
  Project,
} from "@/types/types";
import {
  StoredAbout,
  StoredBlogPost,
  StoredContent,
  StoredContribution,
  StoredExperience,
  StoredProject,
} from "@/types/content";
import {
  aboutData,
  experiences,
  openSourceContributions,
  projects,
} from "@/lib/data";
import { seedBlogPosts } from "@/lib/content/blog-seed";
import {
  resolveTechnologies,
  toPortableTechnology,
} from "@/lib/content/tech-names";
import {
  PortableContribution,
  PortableExperience,
  PortableProject,
} from "@/types/dto";

const CONTENT_DIR = path.join(process.cwd(), "content");
const CONTENT_FILE = path.join(CONTENT_DIR, "content.json");

const CONTENT_VERSION = 1;

/* -------------------------------------------------------------------------- */
/* Seed                                                                       */
/* -------------------------------------------------------------------------- */

/**
 * The default content, derived from the static `src/lib/data.ts` source of truth.
 *
 * This is what a fresh install renders, and it is also the fallback whenever the
 * JSON store is missing or unreadable.
 */
function buildSeedContent(): StoredContent {
  return {
    version: CONTENT_VERSION,
    projects: projects.map<StoredProject>((project) => ({
      id: project.id,
      title: project.title,
      tagline: project.tagline,
      description: project.description,
      image: project.image,
      technologies: project.technologies.map((tech) => tech.name),
      github: project.github ?? null,
      demo: project.demo,
      achievements: project.achievements,
    })),
    experiences: experiences.map<StoredExperience>((experience, index) => ({
      id: index + 1,
      company: experience.company,
      role: experience.role,
      logo: experience.logo,
      from: experience.from,
      to: experience.to,
      location: experience.location,
      description: experience.description,
      technologies: experience.technologies.map((tech) => tech.name),
      github: experience.github,
      demo: experience.demo,
    })),
    contributions: openSourceContributions.map<StoredContribution>(
      (contribution, index) => ({
        id: index + 1,
        title: contribution.title,
        tagline: contribution.tagline,
        period: contribution.period,
        description: contribution.description,
        technologies: contribution.technologies.map((tech) => tech.name),
        github: contribution.github,
      }),
    ),
    posts: seedBlogPosts.map<StoredBlogPost>((post) => ({ ...post })),
    about: {
      goal: aboutData.goal,
      abilities: aboutData.abilities,
      stats: aboutData.stats,
    },
  };
}

/* -------------------------------------------------------------------------- */
/* IO                                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Reads the raw stored content.
 *
 * Returns `null` when the store has never been written (fresh install) or when
 * the file is corrupt — callers fall back to the seed content in that case.
 */
async function readStoredContent(): Promise<StoredContent | null> {
  try {
    const raw = await fs.readFile(CONTENT_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoredContent;

    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.projects)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

async function writeStoredContent(content: StoredContent): Promise<void> {
  await fs.mkdir(CONTENT_DIR, { recursive: true });
  await fs.writeFile(
    CONTENT_FILE,
    `${JSON.stringify(content, null, 2)}\n`,
    "utf8",
  );
}

/**
 * Checks whether the content store can be written to.
 *
 * Serverless platforms ship a read-only filesystem, so an admin edit there
 * would otherwise fail with an opaque `EACCES`. This turns that into a clear,
 * actionable message.
 */
export async function canWriteContent(): Promise<boolean> {
  try {
    await fs.mkdir(CONTENT_DIR, { recursive: true });
    await fs.access(CONTENT_DIR, fs.constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/* Public API                                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Returns the raw stored content, or the seed content when nothing has been
 * persisted yet.
 */
export async function getStoredContent(): Promise<StoredContent> {
  const stored = await readStoredContent();

  if (stored) return stored;

  return buildSeedContent();
}

/**
 * Persists a mutation against the stored content.
 *
 * The callback receives the current content and returns the next content, or
 * `null` to abort without writing.
 */
export async function updateStoredContent(
  mutate: (current: StoredContent) => StoredContent | null | Promise<StoredContent | null>,
): Promise<StoredContent> {
  const current = await getStoredContent();
  const next = await mutate(current);

  if (!next) return current;

  const toWrite: StoredContent = { ...next, version: CONTENT_VERSION };

  await writeStoredContent(toWrite);

  return toWrite;
}

/** Restores the seed content, discarding every admin edit. */
export async function resetStoredContent(): Promise<StoredContent> {
  const seed = buildSeedContent();

  await writeStoredContent(seed);

  return seed;
}

/* -------------------------------------------------------------------------- */
/* Mapping helpers                                                            */
/* -------------------------------------------------------------------------- */

function toProject(stored: StoredProject): Project {
  return {
    id: stored.id,
    title: stored.title,
    tagline: stored.tagline,
    description: stored.description,
    image: stored.image,
    technologies: resolveTechnologies(stored.technologies),
    github: stored.github ?? null,
    demo: stored.demo,
    achievements: stored.achievements ?? [],
  };
}

function toExperience(stored: StoredExperience): Experience {
  return {
    company: stored.company,
    role: stored.role,
    logo: stored.logo,
    from: stored.from,
    to: stored.to,
    location: stored.location,
    description: stored.description ?? [],
    technologies: resolveTechnologies(stored.technologies),
    github: stored.github,
    demo: stored.demo,
  };
}

function toContribution(stored: StoredContribution): OpenSourceContribution {
  return {
    title: stored.title,
    tagline: stored.tagline,
    period: stored.period,
    description: stored.description ?? [],
    technologies: resolveTechnologies(stored.technologies),
    github: stored.github,
  };
}

function toBlogPost(stored: StoredBlogPost): BlogPost {
  return {
    id: stored.id,
    title: stored.title,
    tagline: stored.tagline,
    summary: stored.summary,
    url: stored.url,
    coverImage: stored.coverImage,
    publishedAt: stored.publishedAt,
    tags: stored.tags ?? [],
    readingTime: stored.readingTime,
    achievements: stored.achievements ?? [],
  };
}

function toAbout(stored: StoredAbout): AboutData {
  return {
    goal: stored.goal,
    abilities: stored.abilities ?? [],
    stats: stored.stats ?? { projects: 0, githubContributions: 0 },
  };
}

/* -------------------------------------------------------------------------- */
/* Read helpers (memoised per render pass)                                    */
/* -------------------------------------------------------------------------- */

export const getProjects = cache(async (): Promise<Project[]> => {
  const content = await getStoredContent();
  return content.projects.map(toProject);
});

export const getExperiences = cache(async (): Promise<Experience[]> => {
  const content = await getStoredContent();
  return content.experiences.map(toExperience);
});

export const getContributions = cache(
  async (): Promise<OpenSourceContribution[]> => {
    const content = await getStoredContent();
    return content.contributions.map(toContribution);
  },
);

export const getBlogPosts = cache(async (): Promise<BlogPost[]> => {
  const content = await getStoredContent();
  return content.posts.map(toBlogPost);
});

export const getAbout = cache(async (): Promise<AboutData> => {
  const content = await getStoredContent();
  return toAbout(content.about);
});

/* -------------------------------------------------------------------------- */
/* Portable (JSON-safe) read helpers                                           */
/* -------------------------------------------------------------------------- */

function toPortableProject(stored: StoredProject): PortableProject {
  return {
    id: stored.id,
    title: stored.title,
    tagline: stored.tagline,
    description: stored.description,
    image: stored.image,
    technologies: resolveTechnologies(stored.technologies).map(
      toPortableTechnology,
    ),
    github: stored.github ?? null,
    demo: stored.demo,
    achievements: stored.achievements ?? [],
  };
}

function toPortableExperience(stored: StoredExperience): PortableExperience {
  return {
    company: stored.company,
    role: stored.role,
    logo: stored.logo,
    from: stored.from,
    to: stored.to,
    location: stored.location,
    description: stored.description ?? [],
    technologies: resolveTechnologies(stored.technologies).map(
      toPortableTechnology,
    ),
    github: stored.github,
    demo: stored.demo,
  };
}

function toPortableContribution(
  stored: StoredContribution,
): PortableContribution {
  return {
    title: stored.title,
    tagline: stored.tagline,
    period: stored.period,
    description: stored.description ?? [],
    technologies: resolveTechnologies(stored.technologies).map(
      toPortableTechnology,
    ),
    github: stored.github,
  };
}

export const getPortableProjects = cache(
  async (): Promise<PortableProject[]> => {
    const content = await getStoredContent();
    return content.projects.map(toPortableProject);
  },
);

export const getPortableExperiences = cache(
  async (): Promise<PortableExperience[]> => {
    const content = await getStoredContent();
    return content.experiences.map(toPortableExperience);
  },
);

export const getPortableContributions = cache(
  async (): Promise<PortableContribution[]> => {
    const content = await getStoredContent();
    return content.contributions.map(toPortableContribution);
  },
);
