import { NextResponse } from "next/server";

import { isAdminAuthenticated } from "@/lib/admin/auth";
import {
  canWriteContent,
  getStoredContent,
  resetStoredContent,
  updateStoredContent,
} from "@/lib/content/store";
import {
  StoredBlogPost,
  StoredContribution,
  StoredExperience,
  StoredProject,
} from "@/types/content";

type Collection = "projects" | "experiences" | "contributions" | "posts";

type MutationBody = {
  action: "create" | "update" | "delete" | "reorder" | "reset";
  collection?: Collection;
  id?: number;
  item?: Partial<
    StoredProject & StoredExperience & StoredContribution & StoredBlogPost
  >;
  order?: number[];
};

const COLLECTIONS: Collection[] = [
  "projects",
  "experiences",
  "contributions",
  "posts",
];

/** Re-numbers ids so they stay 1..n and match the visible order. */
function renumber<T extends { id: number }>(items: T[]): T[] {
  return items.map((item, index) => ({ ...item, id: index + 1 }));
}

function isCollection(value: unknown): value is Collection {
  return (
    typeof value === "string" && COLLECTIONS.includes(value as Collection)
  );
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const content = await getStoredContent();

  return NextResponse.json({ content });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: MutationBody;

  try {
    body = (await request.json()) as MutationBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  if (body.action === "reset") {
    await resetStoredContent();

    return NextResponse.json({ success: true });
  }

  if (!(await canWriteContent())) {
    return NextResponse.json(
      {
        error:
          "The content store is not writable on this deployment. Use a host with a persistent, writable filesystem (or mount a volume at ./content) to enable editing.",
      },
      { status: 503 },
    );
  }

  if (!isCollection(body.collection)) {
    return NextResponse.json(
      { error: "Unknown collection." },
      { status: 400 },
    );
  }

  const content = await updateStoredContent((current) => {
    const list = [...current[body.collection!]] as unknown as Array<{
      id: number;
      [key: string]: unknown;
    }>;

    switch (body.action) {
      case "create": {
        const nextId = list.length ? Math.max(...list.map((i) => i.id)) + 1 : 1;
        list.push({ ...(body.item ?? {}), id: nextId } as never);
        break;
      }

      case "update": {
        const index = list.findIndex((item) => item.id === body.id);
        if (index === -1) return null;

        list[index] = { ...list[index], ...(body.item ?? {}) };
        break;
      }

      case "delete": {
        const index = list.findIndex((item) => item.id === body.id);
        if (index === -1) return null;

        list.splice(index, 1);
        break;
      }

      case "reorder": {
        if (!Array.isArray(body.order)) return null;

        const byId = new Map(list.map((item) => [item.id, item]));

        const reordered = body.order
          .map((id) => byId.get(id))
          .filter((item): item is { id: number; [key: string]: unknown } =>
            Boolean(item),
          );

        // Keep any items the client did not mention, appended at the end.
        for (const item of list) {
          if (!body.order.includes(item.id)) reordered.push(item);
        }

        list.length = 0;
        list.push(...reordered);
        break;
      }

      default:
        return null;
    }

    return {
      ...current,
      [body.collection!]: renumber(list),
    };
  });

  return NextResponse.json({ success: true, content });
}
