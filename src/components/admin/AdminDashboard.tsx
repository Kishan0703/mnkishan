"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  FileText,
  FolderKanban,
  GitPullRequest,
  Loader2,
  LogOut,
  RotateCcw,
} from "lucide-react";

import AdminCollection, {
  AdminCollectionItem,
} from "@/components/admin/AdminCollection";
import { availableTechNames } from "@/lib/content/tech-names";
import type {
  StoredBlogPost,
  StoredContribution,
  StoredExperience,
  StoredProject,
} from "@/types/content";

type CollectionKey = "projects" | "experiences" | "contributions" | "posts";

type AdminContent = {
  projects: StoredProject[];
  experiences: StoredExperience[];
  contributions: StoredContribution[];
  posts: StoredBlogPost[];
};

const TABS: Array<{
  key: CollectionKey;
  label: string;
  icon: typeof FolderKanban;
}> = [
  { key: "projects", label: "Projects", icon: FolderKanban },
  { key: "experiences", label: "Experience", icon: Briefcase },
  { key: "contributions", label: "Open Source", icon: GitPullRequest },
  { key: "posts", label: "Blog Posts", icon: FileText },
];

type AdminDashboardProps = {
  onLogout: () => Promise<void>;
  defaultPassword: string;
};

export default function AdminDashboard({
  onLogout,
  defaultPassword,
}: AdminDashboardProps) {
  const [content, setContent] = useState<AdminContent | null>(null);
  const [activeTab, setActiveTab] = useState<CollectionKey>("projects");
  const [isSaving, setIsSaving] = useState(false);
  const [notice, setNotice] = useState<{ text: string; isError: boolean } | null>(
    null,
  );
  const [isResetting, setIsResetting] = useState(false);
  const [showPasswordHint, setShowPasswordHint] = useState(false);

  const techNames = useMemo(() => availableTechNames(), []);

  /** Applies a payload from the content API to local state. */
  const applyContent = useCallback((payload: AdminContent) => {
    setContent({
      projects: payload.projects ?? [],
      experiences: payload.experiences ?? [],
      contributions: payload.contributions ?? [],
      posts: payload.posts ?? [],
    });
  }, []);

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/content", { cache: "no-store" });

      if (response.status === 401) {
        await onLogout();
        return;
      }

      const payload = (await response.json()) as { content?: AdminContent };

      if (payload.content) {
        applyContent(payload.content);
      }
    } catch {
      setNotice({ text: "Could not load content.", isError: true });
    }
  }, [applyContent, onLogout]);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      await load();
      if (cancelled) return;
    })();

    return () => {
      cancelled = true;
    };
  }, [load]);

  const mutate = useCallback(
    async (
      action: "create" | "update" | "delete" | "reorder",
      collection: CollectionKey,
      payload: {
        id?: number;
        item?: Record<string, unknown>;
        order?: number[];
      },
    ) => {
      setIsSaving(true);

      try {
        const response = await fetch("/api/admin/content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action, collection, ...payload }),
        });

        if (response.status === 401) {
          await onLogout();
          return;
        }

        const data = (await response.json()) as {
          content?: AdminContent;
          error?: string;
        };

        if (!response.ok) {
          setNotice({ text: data.error ?? "Save failed.", isError: true });
          return;
        }

        if (data.content) {
          applyContent(data.content);
        }

        setNotice({ text: "Saved.", isError: false });
      } catch {
        setNotice({ text: "Save failed.", isError: true });
      } finally {
        setIsSaving(false);
      }
    },
    [applyContent, onLogout],
  );

  async function handleReset() {
    const confirmed = window.confirm(
      "Reset every edit back to the original content? This cannot be undone.",
    );

    if (!confirmed) return;

    setIsResetting(true);

    try {
      await fetch("/api/admin/content", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });

      await load();
      setNotice({ text: "Content reset to defaults.", isError: false });
    } finally {
      setIsResetting(false);
    }
  }

  if (!content) {
    return (
      <main className="font-bree bg-bg-primary flex min-h-screen items-center justify-center">
        <Loader2 className="text-text-primary h-8 w-8 animate-spin" />
      </main>
    );
  }

  return (
    <main className="font-bree bg-bg-primary min-h-screen w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h1 className="font-splash text-text-primary text-5xl tracking-wide md:text-6xl">
              Admin
            </h1>
            <p className="mt-1 text-sm text-[#F5F5F5]/60">
              Edit everything that appears on the portfolio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isSaving ? (
              <span className="inline-flex items-center gap-2 text-sm text-[#F5F5F5]/60">
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving
              </span>
            ) : null}

            <button
              type="button"
              onClick={handleReset}
              disabled={isResetting}
              className="focus-visible:ring-text-primary inline-flex h-10 items-center gap-2 rounded-md border border-white/15 px-3 text-sm font-bold text-white transition-colors hover:border-text-primary hover:text-text-primary disabled:opacity-60 focus-visible:ring-2 focus-visible:outline-none"
            >
              <RotateCcw className="h-4 w-4" />
              Reset all
            </button>

            <button
              type="button"
              onClick={() => setShowPasswordHint((value) => !value)}
              className="focus-visible:ring-text-primary inline-flex h-10 items-center gap-2 rounded-md border border-white/15 px-3 text-sm font-bold text-white transition-colors hover:border-text-primary hover:text-text-primary focus-visible:ring-2 focus-visible:outline-none"
            >
              Password
            </button>

            <button
              type="button"
              onClick={() => void onLogout()}
              className="focus-visible:ring-text-primary inline-flex h-10 items-center gap-2 rounded-md border border-white/15 px-3 text-sm font-bold text-white transition-colors hover:border-text-primary hover:text-text-primary focus-visible:ring-2 focus-visible:outline-none"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </header>

        <AnimatePresence>
          {showPasswordHint ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="rounded-lg border border-white/10 bg-[#1d1d1d] px-4 py-3 text-sm text-[#F5F5F5]/80">
                <p>
                  The current password is{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-bold text-white">
                    {defaultPassword}
                  </code>
                  . Set the{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 font-bold text-white">
                    ADMIN_PASSWORD
                  </code>{" "}
                  environment variable to change it.
                </p>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {notice ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              role="status"
              className={`overflow-hidden text-sm ${
                notice.isError ? "text-red-400" : "text-[#F5F5F5]/70"
              }`}
            >
              {notice.text}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <nav className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.key === activeTab;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                aria-current={isActive ? "page" : undefined}
                className={`focus-visible:ring-text-primary inline-flex h-11 items-center gap-2 rounded-md border px-4 text-sm font-bold transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                  isActive
                    ? "border-text-primary bg-text-primary text-white"
                    : "border-white/15 text-[#F5F5F5] hover:border-text-primary hover:text-text-primary"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                <span className="opacity-60">({content[tab.key].length})</span>
              </button>
            );
          })}
        </nav>

        <AdminCollection
          key={activeTab}
          collection={activeTab}
          items={content[activeTab] as AdminCollectionItem[]}
          techNames={techNames}
          onMutate={mutate}
        />
      </div>
    </main>
  );
}
