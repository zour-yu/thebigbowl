"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  Users,
} from "lucide-react";
import { BowlLogo } from "@/components/BowlLogo";
import {
  ENQUIRY_TYPES,
  SUBMISSION_STATUSES,
  type EnquiryType,
  type SubmissionStatus,
} from "@/lib/validation/contact";

interface SubmissionRecord {
  id: string;
  referenceCode: string;
  name: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  partySize: number | null;
  preferredDate: string;
  message: string;
  status: SubmissionStatus;
  createdAt: string;
  updatedAt: string;
}

interface CountsSummary {
  total: number;
  new: number;
  read: number;
  replied: number;
}

const STATUS_STYLES: Record<SubmissionStatus, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-200",
  read: "bg-sky-100 text-sky-900 border-sky-200",
  replied: "bg-herb-soft text-herb-dark border-herb/30",
};

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [counts, setCounts] = useState<CountsSummary>({
    total: 0,
    new: 0,
    read: 0,
    replied: 0,
  });
  const [loading, setLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadSubmissions = useCallback(async () => {
    setLoading(true);
    setListError(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (typeFilter !== "all") params.set("type", typeFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());

      const response = await fetch(`/api/contact?${params.toString()}`, {
        cache: "no-store",
      });
      if (response.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = await response.json();
      if (!response.ok) {
        setListError(data.error || "Could not load enquiries.");
        return;
      }
      setSubmissions(data.submissions ?? []);
      if (data.counts) setCounts(data.counts);
    } catch {
      setListError("Network error while loading enquiries.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, typeFilter, searchQuery]);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/login", { cache: "no-store" });
        const data = await res.json();
        setConfigured(Boolean(data.configured));
        setAuthenticated(Boolean(data.authenticated));
      } catch {
        setAuthError("Unable to reach authentication endpoint.");
      } finally {
        setAuthChecked(true);
      }
    }
    checkAuth();
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadSubmissions();
    }
  }, [authenticated, loadSubmissions]);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoggingIn(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.error || "Invalid passcode.");
        return;
      }
      setPasscode("");
      setAuthenticated(true);
    } catch {
      setAuthError("Unable to sign in right now.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setSubmissions([]);
  }

  async function handleStatusChange(id: string, nextStatus: SubmissionStatus) {
    setBusyId(id);
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        await loadSubmissions();
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Delete this enquiry permanently from MongoDB?"
    );
    if (!confirmed) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/contact/${id}`, { method: "DELETE" });
      if (res.ok) {
        await loadSubmissions();
      }
    } finally {
      setBusyId(null);
    }
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <Loader2 className="h-7 w-7 animate-spin text-navy" />
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-5 py-12">
        <div className="w-full max-w-md rounded-3xl border border-border-warm bg-white p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <BowlLogo
              className="h-10 w-10"
              bowlColor="#2E8555"
              strokeColor="#16293D"
              steamColor="#16293D"
            />
            <div>
              <h1 className="font-display text-2xl font-semibold text-navy">
                Staff Enquiries
              </h1>
              <p className="text-xs text-muted">The Big Bowl · Brighton</p>
            </div>
          </div>

          {!configured ? (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold">Admin passcode not configured</p>
              <p className="mt-1 text-xs leading-relaxed">
                Set <code className="font-mono">ADMIN_PASSCODE</code> and{" "}
                <code className="font-mono">MONGODB_URI</code> in your{" "}
                <code className="font-mono">.env.local</code> file or hosting
                environment variables, then restart/redeploy.
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-bold uppercase tracking-wider text-navy/80"
                >
                  Admin Passcode
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    id="admin-passcode"
                    type="password"
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter staff passcode"
                    className="w-full rounded-xl border border-border-warm bg-cream/40 py-3 pl-10 pr-4 text-sm text-ink focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20"
                  />
                </div>
              </div>

              {authError && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                >
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={loggingIn}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-navy-soft disabled:opacity-70"
              >
                {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
                <span>Sign In to Inbox</span>
              </button>
            </form>
          )}

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-navy/75 hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to The Big Bowl website</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      <header className="sticky top-0 z-30 border-b border-border-warm bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2.5 text-navy">
              <BowlLogo
                className="h-8 w-8"
                bowlColor="#2E8555"
                strokeColor="#16293D"
                steamColor="#16293D"
              />
              <div>
                <h1 className="font-display text-lg font-semibold leading-none sm:text-xl">
                  Enquiries Inbox
                </h1>
                <p className="text-[11px] text-muted">
                  The Big Bowl · MongoDB Live View
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden rounded-full border border-border-warm px-4 py-2 text-xs font-semibold text-navy hover:bg-plaster-light sm:inline-flex"
            >
              View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-cream hover:bg-navy-soft"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {[
            { label: "Total Enquiries", value: counts.total, tone: "text-navy" },
            { label: "New", value: counts.new, tone: "text-amber-700" },
            { label: "Read", value: counts.read, tone: "text-sky-700" },
            { label: "Replied", value: counts.replied, tone: "text-herb-dark" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border-warm bg-white p-4 sm:p-5"
            >
              <p className="text-xs font-semibold text-muted">{stat.label}</p>
              <p
                className={`mt-1 font-display text-2xl font-semibold tabular-nums sm:text-3xl ${stat.tone}`}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border-warm bg-white p-4 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, ref code, or message..."
              className="w-full rounded-xl border border-border-warm bg-cream/40 py-2.5 pl-10 pr-4 text-sm text-ink focus:border-navy focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-border-warm bg-cream/40 px-3 py-2.5 text-xs font-semibold text-navy focus:border-navy focus:outline-none"
            >
              <option value="all">All Statuses</option>
              {SUBMISSION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by enquiry type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-xl border border-border-warm bg-cream/40 px-3 py-2.5 text-xs font-semibold text-navy focus:border-navy focus:outline-none"
            >
              <option value="all">All Types</option>
              {ENQUIRY_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={loadSubmissions}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-warm bg-plaster-light px-3.5 py-2.5 text-xs font-semibold text-navy hover:bg-plaster"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {listError && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {listError}
          </div>
        )}

        {/* List */}
        <div className="mt-6 space-y-4">
          {loading && submissions.length === 0 ? (
            <div className="flex items-center justify-center rounded-2xl border border-border-warm bg-white py-16 text-sm text-muted">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Loading enquiries from MongoDB...
            </div>
          ) : submissions.length === 0 ? (
            <div className="rounded-2xl border border-border-warm bg-white px-6 py-16 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-herb/70" />
              <p className="mt-3 font-display text-xl font-semibold text-navy">
                No enquiries found
              </p>
              <p className="mt-1 text-sm text-muted">
                Submit a message through the contact form on the homepage to see
                it appear here in real time.
              </p>
            </div>
          ) : (
            submissions.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-border-warm bg-white p-5 shadow-2xs transition-colors hover:border-navy/25 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-navy bg-plaster px-2.5 py-0.5 rounded-full">
                        {item.referenceCode}
                      </span>
                      <span className="rounded-full bg-navy/8 px-2.5 py-0.5 text-xs font-semibold text-navy">
                        {item.enquiryType}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                          STATUS_STYLES[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-semibold text-navy">
                      {item.name}
                    </h2>

                    <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                      <a
                        href={`mailto:${item.email}`}
                        className="inline-flex items-center gap-1 hover:text-navy"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>{item.email}</span>
                      </a>
                      {item.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          <span>{item.phone}</span>
                        </span>
                      )}
                      {item.partySize !== null && (
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          <span>Party of {item.partySize}</span>
                        </span>
                      )}
                      {item.preferredDate && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          <span>Preferred: {item.preferredDate}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <select
                      aria-label={`Status for ${item.name}`}
                      disabled={busyId === item.id}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(
                          item.id,
                          e.target.value as SubmissionStatus
                        )
                      }
                      className="rounded-lg border border-border-warm bg-cream/60 px-2.5 py-1.5 text-xs font-semibold text-navy focus:border-navy focus:outline-none disabled:opacity-60"
                    >
                      {SUBMISSION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.charAt(0).toUpperCase() + s.slice(1)}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
                      aria-label={`Delete enquiry ${item.referenceCode}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-wrap rounded-xl bg-cream/70 p-4 text-sm leading-relaxed text-ink">
                  {item.message}
                </p>

                <p className="mt-3 text-[11px] text-muted">
                  Received{" "}
                  {new Date(item.createdAt).toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
