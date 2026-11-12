"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, ShieldCheck } from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#08090b] px-6 py-10 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-cyan-300">FLUXON / CONTROL ROOM</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Admin dashboard</h1>
            <p className="mt-2 text-sm text-white/50">Private workspace for authorised team members.</p>
          </div>
          <button onClick={handleSignOut} disabled={signingOut} className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-sm text-white/75 hover:border-cyan-300 hover:text-cyan-200 disabled:opacity-50">
            <LogOut size={16} /> {signingOut ? "Signing out..." : "Sign out"}
          </button>
        </header>

        <section className="mt-10 border border-cyan-300/20 bg-cyan-300/[0.04] p-6">
          <div className="flex items-center gap-3 text-cyan-200">
            <ShieldCheck size={20} />
            <h2 className="text-sm font-semibold tracking-wide">AUTHENTICATED ADMIN SESSION</h2>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
            Your private admin portal is protected. The next step is connecting the inquiries table
            and building the enquiry management workspace.
          </p>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-3">
          {["Total enquiries", "New enquiries", "Under review"].map((label) => (
            <div key={label} className="border border-white/10 bg-white/[0.025] p-5">
              <p className="text-xs font-mono uppercase tracking-widest text-white/45">{label}</p>
              <p className="mt-4 text-2xl font-semibold text-white/80">—</p>
              <p className="mt-1 text-xs text-white/35">Enquiry data integration next</p>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
