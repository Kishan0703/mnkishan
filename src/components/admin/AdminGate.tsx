"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Loader2 } from "lucide-react";

import AdminDashboard from "@/components/admin/AdminDashboard";
import { DEFAULT_ADMIN_PASSWORD } from "@/lib/admin/constants";

type AuthState = "checking" | "unauthenticated" | "authenticated";

export default function AdminGate() {
  const [state, setState] = useState<AuthState>("checking");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const response = await fetch("/api/admin/auth", { cache: "no-store" });
        const payload = (await response.json()) as { authenticated: boolean };

        if (!cancelled) {
          setState(payload.authenticated ? "authenticated" : "unauthenticated");
        }
      } catch {
        if (!cancelled) setState("unauthenticated");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.success) {
        setError(payload.error ?? "Unable to sign in.");
        return;
      }

      setPassword("");
      setState("authenticated");
    } catch {
      setError("Unable to reach the server.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setState("unauthenticated");
  }

  if (state === "checking") {
    return (
      <main className="font-bree bg-bg-primary flex min-h-screen items-center justify-center">
        <Loader2 className="text-text-primary h-8 w-8 animate-spin" />
        <span className="sr-only">Checking session</span>
      </main>
    );
  }

  if (state === "authenticated") {
    return (
      <AdminDashboard
        onLogout={handleLogout}
        defaultPassword={DEFAULT_ADMIN_PASSWORD}
      />
    );
  }

  return (
    <main className="font-bree bg-bg-primary flex min-h-screen items-center justify-center px-4 py-16">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-sm rounded-[1.75rem] border-2 border-dashed border-[#E25543]/40 bg-[#1d1d1d] p-7"
      >
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="bg-bg-tertiary flex h-14 w-14 items-center justify-center rounded-full">
            <KeyRound className="h-6 w-6 text-white" />
          </span>
          <h1 className="font-splash text-text-primary text-4xl tracking-wide">
            Admin
          </h1>
          <p className="text-sm text-[#F5F5F5]/70">
            Enter the admin password to manage this portfolio.
          </p>
        </div>

        <label
          htmlFor="admin-password"
          className="font-bree text-text-primary mt-7 block text-sm font-bold tracking-wide"
        >
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="focus-visible:ring-text-primary mt-2 w-full rounded-md border border-white/15 bg-[#111] px-4 py-3 text-white focus-visible:ring-2 focus-visible:outline-none"
        />

        <AnimatePresence>
          {error ? (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              role="alert"
              className="mt-3 text-sm text-red-400"
            >
              {error}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-visible:ring-text-primary font-gochi mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border-2 border-[#3E3124] bg-[#E9D3BB] px-5 text-lg text-[#3E3124] shadow-[4px_4px_0_#3E3124] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:outline-none"
        >
          {isSubmitting ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <KeyRound className="h-5 w-5" />
          )}
          Unlock
        </button>
      </motion.form>
    </main>
  );
}
