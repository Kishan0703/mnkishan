"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronUp,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import type {
  StoredBlogPost,
  StoredContribution,
  StoredExperience,
  StoredProject,
} from "@/types/content";

type CollectionKey = "projects" | "experiences" | "contributions" | "posts";

type CollectionItem =
  | StoredProject
  | StoredExperience
  | StoredContribution
  | StoredBlogPost;

export type AdminCollectionItem = CollectionItem;

export type AdminCollectionProps = {
  collection: CollectionKey;
  items: CollectionItem[];
  techNames: string[];
  onMutate: (
    action: "create" | "update" | "delete" | "reorder",
    collection: CollectionKey,
    payload: {
      id?: number;
      item?: Record<string, unknown>;
      order?: number[];
    },
  ) => Promise<void>;
};

/** Field definitions per collection — drives the generic editor form. */
type FieldDef =
  | { key: string; label: string; type: "text" | "textarea" | "url" }
  | { key: string; label: string; type: "list" }
  | { key: string; label: string; type: "techs" };

const FIELD_DEFS: Record<CollectionKey, FieldDef[]> = {
  projects: [
    { key: "title", label: "Title", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "description", label: "Description", type: "textarea" },
    { key: "image", label: "Image path", type: "text" },
    { key: "github", label: "GitHub URL", type: "url" },
    { key: "demo", label: "Demo URL", type: "url" },
    { key: "achievements", label: "Highlights", type: "list" },
    { key: "technologies", label: "Stack", type: "techs" },
  ],
  experiences: [
    { key: "company", label: "Company", type: "text" },
    { key: "role", label: "Role", type: "text" },
    { key: "logo", label: "Logo path", type: "text" },
    { key: "from", label: "From", type: "text" },
    { key: "to", label: "To", type: "text" },
    { key: "location", label: "Location", type: "text" },
    { key: "description", label: "Highlights", type: "list" },
    { key: "github", label: "GitHub URL", type: "url" },
    { key: "demo", label: "Website URL", type: "url" },
    { key: "technologies", label: "Stack", type: "techs" },
  ],
  contributions: [
    { key: "title", label: "Title", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "period", label: "Period", type: "text" },
    { key: "description", label: "Highlights", type: "list" },
    { key: "github", label: "Pull request URL", type: "url" },
    { key: "technologies", label: "Stack", type: "techs" },
  ],
  posts: [
    { key: "title", label: "Title", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "summary", label: "Summary", type: "textarea" },
    { key: "url", label: "Article URL", type: "url" },
    { key: "coverImage", label: "Cover image path", type: "text" },
    { key: "publishedAt", label: "Published at", type: "text" },
    { key: "readingTime", label: "Reading time", type: "text" },
    { key: "tags", label: "Tags", type: "list" },
    { key: "achievements", label: "Key points", type: "list" },
  ],
};

const BLANK_ITEMS: Record<CollectionKey, Record<string, unknown>> = {
  projects: {
    title: "New project",
    tagline: "",
    description: "",
    image: "/projects/placeholder.png",
    technologies: [],
    github: null,
    demo: "",
    achievements: [],
  },
  experiences: {
    company: "New company",
    role: "Role",
    logo: "/company/Fintrix.png",
    from: "2026",
    to: "Present",
    location: "Remote",
    description: [],
    technologies: [],
    github: "",
    demo: "",
  },
  contributions: {
    title: "New contribution",
    tagline: "GitHub PR",
    period: "2026",
    description: [],
    technologies: [],
    github: "",
  },
  posts: {
    title: "New article",
    tagline: "",
    summary: "",
    url: "",
    coverImage: "",
    publishedAt: "",
    tags: [],
    readingTime: "",
    achievements: [],
  },
};

/** Renders a value as a string for the collapsed summary line. */
function previewOf(item: CollectionItem): string {
  const record = item as unknown as Record<string, unknown>;

  if (typeof record.title === "string") return record.title;
  if (typeof record.company === "string") return record.company;

  return "Untitled";
}

/* -------------------------------------------------------------------------- */
/* Field inputs                                                               */
/* -------------------------------------------------------------------------- */

type FieldProps = {
  field: FieldDef;
  value: unknown;
  techNames: string[];
  onChange: (value: unknown) => void;
};

function ListInput({
  value,
  onChange,
}: {
  value: unknown;
  onChange: (value: unknown) => void;
}) {
  const entries = Array.isArray(value) ? (value as string[]) : [];
  const [draft, setDraft] = useState("");

  return (
    <div className="flex flex-col gap-2">
      {entries.map((entry, index) => (
        <div key={`${entry}-${index}`} className="flex items-start gap-2">
          <input
            type="text"
            value={entry}
            onChange={(event) => {
              const next = [...entries];
              next[index] = event.target.value;
              onChange(next);
            }}
            className="focus-visible:ring-text-primary w-full rounded-md border border-white/15 bg-[#111] px-3 py-2 text-sm text-white focus-visible:ring-2 focus-visible:outline-none"
          />
          <button
            type="button"
            aria-label="Remove entry"
            onClick={() =>
              onChange(entries.filter((_, i) => i !== index))
            }
            className="focus-visible:ring-text-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-red-400 hover:text-red-400 focus-visible:ring-2 focus-visible:outline-none"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          placeholder="Add an entry…"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            if (!draft.trim()) return;
            onChange([...entries, draft.trim()]);
            setDraft("");
          }}
          className="focus-visible:ring-text-primary w-full rounded-md border border-white/15 bg-[#111] px-3 py-2 text-sm text-white focus-visible:ring-2 focus-visible:outline-none"
        />
        <button
          type="button"
          onClick={() => {
            if (!draft.trim()) return;
            onChange([...entries, draft.trim()]);
            setDraft("");
          }}
          className="focus-visible:ring-text-primary inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-text-primary hover:text-text-primary focus-visible:ring-2 focus-visible:outline-none"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

function TechInput({
  value,
  techNames,
  onChange,
}: {
  value: unknown;
  techNames: string[];
  onChange: (value: unknown) => void;
}) {
  const selected = Array.isArray(value) ? (value as string[]) : [];

  return (
    <div className="flex flex-wrap gap-2">
      {techNames.map((name) => {
        const isSelected = selected.includes(name);

        return (
          <button
            key={name}
            type="button"
            aria-pressed={isSelected}
            onClick={() =>
              onChange(
                isSelected
                  ? selected.filter((item) => item !== name)
                  : [...selected, name],
              )
            }
            className={`focus-visible:ring-text-primary rounded-md border px-2.5 py-1.5 text-xs font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none ${
              isSelected
                ? "border-text-primary bg-text-primary text-white"
                : "border-white/15 text-white/70 hover:border-text-primary"
            }`}
          >
            {name}
          </button>
        );
      })}
    </div>
  );
}

function Field({ field, value, techNames, onChange }: FieldProps) {
  if (field.type === "list") {
    return (
      <ListInput value={value} onChange={onChange} />
    );
  }

  if (field.type === "techs") {
    return (
      <TechInput
        value={value}
        techNames={techNames}
        onChange={onChange}
      />
    );
  }

  if (field.type === "textarea") {
    return (
      <textarea
        rows={4}
        value={typeof value === "string" ? value : ""}
        onChange={(event) => onChange(event.target.value)}
        className="focus-visible:ring-text-primary w-full rounded-md border border-white/15 bg-[#111] px-3 py-2 text-sm text-white focus-visible:ring-2 focus-visible:outline-none"
      />
    );
  }

  return (
    <input
      type={field.type === "url" ? "url" : "text"}
      value={typeof value === "string" ? value : ""}
      onChange={(event) => onChange(event.target.value)}
      className="focus-visible:ring-text-primary w-full rounded-md border border-white/15 bg-[#111] px-3 py-2 text-sm text-white focus-visible:ring-2 focus-visible:outline-none"
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Collection                                                                 */
/* -------------------------------------------------------------------------- */

export default function AdminCollection({
  collection,
  items,
  techNames,
  onMutate,
}: AdminCollectionProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [isCreating, setIsCreating] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [isCreatingBusy, setIsCreatingBusy] = useState(false);

  const fields = FIELD_DEFS[collection];

  const orderedItems = useMemo(() => [...items], [items]);

  function startEditing(item: CollectionItem) {
    setIsCreating(false);
    setEditingId(item.id);
    setDraft({ ...(item as unknown as Record<string, unknown>) });
  }

  function startCreating() {
    setEditingId(null);
    setIsCreating(true);
    setDraft({ ...BLANK_ITEMS[collection] });
  }

  function cancelEditing() {
    setEditingId(null);
    setIsCreating(false);
    setDraft({});
  }

  async function handleSave() {
    if (isCreating) {
      setIsCreatingBusy(true);
      await onMutate("create", collection, { item: draft });
      setIsCreatingBusy(false);
    } else if (editingId !== null) {
      setBusyId(editingId);
      await onMutate("update", collection, { id: editingId, item: draft });
      setBusyId(null);
    }

    cancelEditing();
  }

  async function handleDelete(item: CollectionItem) {
    const confirmed = window.confirm(
      `Delete "${previewOf(item)}"? This cannot be undone.`,
    );

    if (!confirmed) return;

    setBusyId(item.id);
    await onMutate("delete", collection, { id: item.id });
    setBusyId(null);

    if (editingId === item.id) cancelEditing();
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const target = index + direction;

    if (target < 0 || target >= orderedItems.length) return;

    const next = [...orderedItems];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);

    await onMutate("reorder", collection, {
      order: next.map((item) => item.id),
    });
  }

  return (
    <section className="flex flex-col gap-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={isCreating ? cancelEditing : startCreating}
          className="focus-visible:ring-text-primary font-gochi inline-flex h-11 items-center gap-2 rounded-md border-2 border-[#3E3124] bg-[#E9D3BB] px-5 text-lg text-[#3E3124] shadow-[4px_4px_0_#3E3124] transition-transform hover:scale-[1.02] focus-visible:ring-2 focus-visible:outline-none"
        >
          {isCreating ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          {isCreating ? "Cancel" : "Add new"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isCreating ? (
          <motion.div
            key="__create__"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <EditorForm
              title="New item"
              fields={fields}
              draft={draft}
              techNames={techNames}
              onChange={(key, value) =>
                setDraft((current) => ({ ...current, [key]: value }))
              }
              onSave={handleSave}
              onCancel={cancelEditing}
              isSaving={isCreatingBusy}
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <ul className="flex flex-col gap-3">
        {orderedItems.map((item, index) => {
          const isOpen = editingId === item.id;

          return (
            <li
              key={item.id}
              className="rounded-lg border border-white/10 bg-[#1d1d1d]"
            >
              <div className="flex flex-wrap items-center gap-3 px-4 py-3">
                <span className="font-bree text-text-primary text-sm font-black">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1 truncate text-sm font-bold text-white">
                  {previewOf(item)}
                </span>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Move up"
                    disabled={index === 0}
                    onClick={() => void handleMove(index, -1)}
                    className="focus-visible:ring-text-primary inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-text-primary hover:text-text-primary disabled:opacity-30 focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    aria-label="Move down"
                    disabled={index === orderedItems.length - 1}
                    onClick={() => void handleMove(index, 1)}
                    className="focus-visible:ring-text-primary inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-text-primary hover:text-text-primary disabled:opacity-30 focus-visible:ring-2 focus-visible:outline-none"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    aria-label="Edit"
                    onClick={() =>
                      isOpen ? cancelEditing() : startEditing(item)
                    }
                    className="focus-visible:ring-text-primary inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-text-primary hover:text-text-primary focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <Pencil className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label="Delete"
                    onClick={() => void handleDelete(item)}
                    className="focus-visible:ring-text-primary inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-red-400 hover:text-red-400 focus-visible:ring-2 focus-visible:outline-none"
                  >
                    {busyId === item.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-white/10 px-4 py-4">
                      <EditorForm
                        title={`Editing "${previewOf(item)}"`}
                        fields={fields}
                        draft={draft}
                        techNames={techNames}
                        onChange={(key, value) =>
                          setDraft((current) => ({
                            ...current,
                            [key]: value,
                          }))
                        }
                        onSave={handleSave}
                        onCancel={cancelEditing}
                        isSaving={busyId === item.id}
                      />
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {orderedItems.length === 0 ? (
        <p className="rounded-lg border border-dashed border-white/15 px-4 py-8 text-center text-sm text-[#F5F5F5]/60">
          Nothing here yet. Use &ldquo;Add new&rdquo; to create the first entry.
        </p>
      ) : null}
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Editor form                                                                */
/* -------------------------------------------------------------------------- */

type EditorFormProps = {
  title: string;
  fields: FieldDef[];
  draft: Record<string, unknown>;
  techNames: string[];
  onChange: (key: string, value: unknown) => void;
  onSave: () => void;
  onCancel: () => void;
  isSaving: boolean;
};

function EditorForm({
  title,
  fields,
  draft,
  techNames,
  onChange,
  onSave,
  onCancel,
  isSaving,
}: EditorFormProps) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-text-primary font-bree text-sm font-black tracking-widest uppercase">
        {title}
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.key}
            className={
              field.type === "textarea" || field.type === "techs"
                ? "sm:col-span-2"
                : ""
            }
          >
            <label
              htmlFor={`field-${field.key}`}
              className="font-bree text-text-primary mb-1.5 block text-sm font-bold tracking-wide"
            >
              {field.label}
            </label>
            <div id={`field-${field.key}`}>
              <Field
                field={field}
                value={draft[field.key]}
                techNames={techNames}
                onChange={(value) => onChange(field.key, value)}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onSave}
          disabled={isSaving}
          className="focus-visible:ring-text-primary font-gochi inline-flex h-11 items-center gap-2 rounded-md border-2 border-[#3E3124] bg-[#E9D3BB] px-5 text-lg text-[#3E3124] shadow-[4px_4px_0_#3E3124] transition-transform hover:scale-[1.02] disabled:opacity-60 focus-visible:ring-2 focus-visible:outline-none"
        >
          {isSaving ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Check className="h-5 w-5" />
          )}
          Save
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="focus-visible:ring-text-primary inline-flex h-11 items-center gap-2 rounded-md border border-white/15 px-4 text-sm font-bold text-white transition-colors hover:border-text-primary hover:text-text-primary focus-visible:ring-2 focus-visible:outline-none"
        >
          <ChevronDown className="h-4 w-4" />
          Cancel
        </button>
      </div>
    </div>
  );
}
