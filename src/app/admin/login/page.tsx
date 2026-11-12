"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) throw signInError;

      // Remove the server-enforced signed-out marker only after credentials
      // have been accepted and a fresh Supabase session has been created.
      const clearLogout = await fetch("/api/admin/logout", {
        method: "DELETE",
        credentials: "same-origin",
        cache: "no-store",
      });
      if (!clearLogout.ok) {
        throw new Error("Signed in, but could not initialise the admin session. Please try again.");
      }

      window.location.replace("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const queryError = searchParams.get("error");

  return (
    <main className="min-h-screen bg-[#08090b] text-white flex items-center justify-center px-5 py-16">
      <section className="w-full max-w-md border border-white/10 bg-[#0e1014] p-8 shadow-2xl">
        <p className="font-mono text-xs tracking-[0.28em] text-cyan-300">FLUXON / INTERNAL</p>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight">Admin access</h1>
        <p className="mt-2 text-sm text-white/55">Sign in with your authorised team account.</p>

        {queryError === "unauthorized" && (
          <p role="alert" className="mt-6 border border-amber-400/30 bg-amber-400/5 p-3 text-sm text-amber-200">
            This account does not have admin access.
          </p>
        )}
        {queryError === "configuration" && (
          <p role="alert" className="mt-6 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200">
            Admin authentication is not configured. Check the server environment variables.
          </p>
        )}
        {error && <p role="alert" className="mt-6 border border-red-400/30 bg-red-400/5 p-3 text-sm text-red-200">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block text-xs font-mono uppercase tracking-widest text-white/60">
            Email
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 w-full border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
              placeholder="admin@example.com"
            />
          </label>
          <label className="block text-xs font-mono uppercase tracking-widest text-white/60">
            Password
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full border border-white/15 bg-black/30 px-4 py-3 text-sm text-white outline-none focus:border-cyan-300"
              placeholder="Enter your password"
            />
          </label>
          <button
            type="submit"
            disabled={busy}
            className="w-full border border-cyan-300/60 bg-cyan-300 px-5 py-3 text-sm font-semibold text-[#071014] transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Authenticating..." : "Sign in to admin"}
          </button>
        </form>
        <p className="mt-6 text-center text-[11px] text-white/35">Private access · No public registration</p>
      </section>
    </main>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#08090b] text-white flex items-center justify-center">
          <p className="font-mono text-xs tracking-widest text-cyan-300">LOADING ADMIN ACCESS...</p>
        </main>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
