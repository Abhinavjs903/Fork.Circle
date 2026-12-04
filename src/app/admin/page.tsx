"use client";

import { useCallback, useEffect, useState } from "react";
import { LogOut, RefreshCw, ShieldCheck, Inbox, Mail, CalendarDays } from "lucide-react";

type Inquiry = {
  id?: string | number;
  reference_id?: string;
  full_name?: string;
  email?: string;
  organisation?: string;
  role?: string;
  collaboration_type?: string;
  event_name?: string | null;
  expected_event_date?: string | null;
  estimated_audience?: number | null;
  requirements?: string;
  additional_message?: string | null;
  status?: string;
  created_at?: string;
};

type DashboardData = {
  inquiries: Inquiry[];
  counts: { total: number; new: number };
};

function formatDate(value?: string | null) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData>({ inquiries: [], counts: { total: 0, new: 0 } });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  const loadInquiries = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    else setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/admin/inquiries", {
        method: "GET",
        credentials: "same-origin",
        cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not load enquiries.");
      }
      setData({
        inquiries: Array.isArray(result.inquiries) ? result.inquiries : [],
        counts: {
          total: Number(result.counts?.total ?? 0),
          new: Number(result.counts?.new ?? 0),
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load enquiries.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadInquiries();
  }, [loadInquiries]);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    setSignOutError("");
    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Sign out failed. Please try again.");
      }
      window.location.replace("/admin/login?signedOut=1");
    } catch (err) {
      setSignOutError(err instanceof Error ? err.message : "Sign out failed. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#08090b] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/10 pb-7">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-cyan-300">Fork Circle / CONTROL ROOM</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">Admin dashboard</h1>
            <p className="mt-2 text-sm text-white/50">Private workspace for authorised team members.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadInquiries(true)}
              disabled={refreshing || loading}
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-sm text-white/75 hover:border-cyan-300 hover:text-cyan-200 disabled:opacity-50"
            >
              <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="inline-flex items-center gap-2 border border-white/15 px-4 py-2.5 text-sm text-white/75 hover:border-cyan-300 hover:text-cyan-200 disabled:opacity-50"
            >
              <LogOut size={16} />
              {signingOut ? "Signing out..." : "Sign out"}
            </button>
          </div>
        </header>

        {signOutError && <p role="alert" className="mt-5 border border-red-400/30 p-3 text-sm text-red-200">{signOutError}</p>}

        <section className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="border border-white/10 bg-white/[0.025] p-5">
            <div className="flex items-center justify-between text-white/50">
              <p className="text-xs font-mono uppercase tracking-widest">Total enquiries</p>
              <Inbox size={17} />
            </div>
            <p className="mt-4 text-3xl font-semibold">{loading ? "…" : data.counts.total}</p>
          </div>
          <div className="border border-cyan-300/20 bg-cyan-300/[0.04] p-5">
            <div className="flex items-center justify-between text-cyan-200/70">
              <p className="text-xs font-mono uppercase tracking-widest">New enquiries</p>
              <Mail size={17} />
            </div>
            <p className="mt-4 text-3xl font-semibold text-cyan-100">{loading ? "…" : data.counts.new}</p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-4 flex items-center gap-3">
            <ShieldCheck size={18} className="text-cyan-300" />
            <h2 className="text-lg font-semibold">Partnership enquiries</h2>
            <span className="text-xs text-white/35">Latest 100</span>
          </div>

          {error && (
            <div role="alert" className="border border-red-400/30 bg-red-400/5 p-5 text-sm text-red-200">
              <p>{error}</p>
              <button onClick={() => void loadInquiries(true)} className="mt-3 underline underline-offset-4">Try again</button>
            </div>
          )}

          {!error && loading && <p className="border border-white/10 p-6 text-sm text-white/50">Loading enquiries…</p>}

          {!error && !loading && data.inquiries.length === 0 && (
            <div className="border border-white/10 p-8 text-center">
              <Inbox size={25} className="mx-auto text-white/30" />
              <p className="mt-3 text-sm text-white/65">No enquiries received yet.</p>
            </div>
          )}

          {!error && !loading && data.inquiries.length > 0 && (
            <div className="overflow-x-auto border border-white/10">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-white/[0.04] text-xs uppercase tracking-wider text-white/45">
                  <tr>
                    <th className="px-4 py-3 font-medium">Enquiry</th>
                    <th className="px-4 py-3 font-medium">Organisation</th>
                    <th className="px-4 py-3 font-medium">Collaboration</th>
                    <th className="px-4 py-3 font-medium">Event date</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Received</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {data.inquiries.map((item, index) => (
                    <tr key={item.id ?? item.reference_id ?? index} className="align-top hover:bg-white/[0.025]">
                      <td className="px-4 py-4">
                        <p className="font-medium text-white/90">{item.full_name || "Unnamed"}</p>
                        <a href={item.email ? `mailto:${item.email}` : undefined} className="mt-1 block text-xs text-cyan-300/80 hover:text-cyan-200">{item.email || "No email"}</a>
                        <p className="mt-1 font-mono text-[10px] text-white/30">{item.reference_id || "No reference"}</p>
                      </td>
                      <td className="px-4 py-4">
                        <p className="text-white/80">{item.organisation || "—"}</p>
                        <p className="mt-1 text-xs text-white/40">{item.role || ""}</p>
                      </td>
                      <td className="px-4 py-4 text-white/70">{item.collaboration_type || "—"}</td>
                      <td className="px-4 py-4 text-white/60">
                        <span className="inline-flex items-center gap-2"><CalendarDays size={13} />{formatDate(item.expected_event_date)}</span>
                        {item.event_name && <p className="mt-1 text-xs text-white/35">{item.event_name}</p>}
                      </td>
                      <td className="px-4 py-4">
                        <span className="border border-cyan-300/20 bg-cyan-300/[0.06] px-2 py-1 text-xs text-cyan-200">{item.status || "unknown"}</span>
                      </td>
                      <td className="px-4 py-4 text-xs text-white/45">{formatDate(item.created_at)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="mt-3 text-xs text-white/30">Enquiry details are read-only in this version. Status updates and individual enquiry views are the next layer.</p>
        </section>
      </div>
    </main>
  );
}
