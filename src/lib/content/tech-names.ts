import { IconType } from "react-icons";

import { Technology } from "@/types/types";
import { Tech } from "@/lib/technology";

/**
 * A name -> Technology lookup built from the `Tech` registry.
 *
 * The admin content store persists technology by name only, so the icons have to
 * be re-attached when the content is read back.
 */
const techByName = new Map<string, Technology>(
  Object.values(Tech).map((tech) => [tech.name, tech as Technology]),
);

/**
 * Resolves a list of technology names into `Technology` objects.
 *
 * Unknown names are dropped rather than throwing, so a typo in the admin panel
 * can never take the whole site down.
 */
export function resolveTechnologies(names: string[] | undefined): Technology[] {
  if (!names?.length) return [];

  return names
    .map((name) => techByName.get(name.trim()))
    .filter((tech): tech is Technology => Boolean(tech));
}

/** Every technology name available in the registry, sorted for the admin picker. */
export function availableTechNames(): string[] {
  return Array.from(techByName.keys()).sort((a, b) => a.localeCompare(b));
}

/**
 * A technology in a shape that survives JSON transport.
 *
 * React components cannot be serialised, so the icon is sent as the name of the
 * `Tech` registry entry and re-attached on the client.
 */
export type PortableTechnology = {
  name: string;
  color: string;
  iconKey: string;
};

/** Strips a `Technology` down to its JSON-safe form. */
export function toPortableTechnology(tech: Technology): PortableTechnology {
  return {
    name: tech.name,
    color: tech.color,
    iconKey: findIconKey(tech.name),
  };
}

function findIconKey(name: string): string {
  const entry = Object.entries(Tech).find(
    ([, tech]) => tech.name === name,
  );

  return entry ? entry[0] : "";
}

/**
 * Re-attaches the icon component to a portable technology.
 *
 * Returns `null` when the registry entry is missing, so a stale name cannot
 * crash the render.
 */
export function hydrateTechnology(
  portable: PortableTechnology,
): Technology | null {
  const entry = (Tech as Record<string, { name: string; color: string; icon: IconType }>)[
    portable.iconKey
  ];

  if (!entry) return null;

  return {
    name: entry.name,
    color: entry.color,
    icon: entry.icon,
  };
}
