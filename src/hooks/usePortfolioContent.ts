"use client";

import { useEffect, useState } from "react";

import { hydrateTechnology, PortableTechnology } from "@/lib/content/tech-names";
import {
  PortableBlogPost,
  PortableContribution,
  PortableExperience,
  PortableProject,
} from "@/types/dto";
import { Technology } from "@/types/types";

/**
 * Re-attaches the technology icon components to a portable technology list.
 *
 * Icons are React components, so they cannot cross the JSON boundary — the API
 * sends the registry key and the client resolves it back to a component.
 */
function hydrateTechnologies(
  technologies: PortableTechnology[] | undefined,
): Technology[] {
  if (!technologies?.length) return [];

  return technologies
    .map((tech) => hydrateTechnology(tech))
    .filter((tech): tech is Technology => Boolean(tech));
}

/* -------------------------------------------------------------------------- */
/* Hooks                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Loads a collection, re-fetching whenever `version` changes.
 *
 * `version` is bumped by the admin dashboard after every mutation, which is how
 * the public sections pick up edits.
 */
function useCollection<T>(path: string) {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(path, { cache: "no-store" });

        if (!response.ok) {
          throw new Error(`Failed to load ${path}`);
        }

        const payload = (await response.json()) as { items: T[] };

        if (!cancelled) setItems(payload.items);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error("Unknown error"));
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [path, version]);

  return {
    items,
    isLoading,
    error,
    refresh: () => setVersion((v) => v + 1),
  };
}

/** The admin-editable project list. */
export function useProjects() {
  const { items, isLoading, error, refresh } =
    useCollection<PortableProject>("/api/portfolio/projects");

  return {
    items: items.map((project) => ({
      ...project,
      technologies: hydrateTechnologies(project.technologies),
    })),
    isLoading,
    error,
    refresh,
  };
}

/** The admin-editable experience list. */
export function useExperiences() {
  const { items, isLoading, error, refresh } =
    useCollection<PortableExperience>("/api/portfolio/experiences");

  return {
    items: items.map((experience) => ({
      ...experience,
      technologies: hydrateTechnologies(experience.technologies),
    })),
    isLoading,
    error,
    refresh,
  };
}

/** The admin-editable open-source contribution list. */
export function useContributions() {
  const { items, isLoading, error, refresh } =
    useCollection<PortableContribution>("/api/portfolio/contributions");

  return {
    items: items.map((contribution) => ({
      ...contribution,
      technologies: hydrateTechnologies(contribution.technologies),
    })),
    isLoading,
    error,
    refresh,
  };
}

/** The admin-editable blog post list. */
export function useBlogPosts() {
  const { items, isLoading, error, refresh } =
    useCollection<PortableBlogPost>("/api/portfolio/posts");

  return { items, isLoading, error, refresh };
}
