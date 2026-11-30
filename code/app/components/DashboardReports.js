"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AlertIcon, ArrowRight, GithubIcon } from "./icons";
import { formatRelative, getGrade, scoreTone } from "@/lib/format";

export default function DashboardReports() {
  const [status, setStatus] = useState("loading");
  const [reports, setReports] = useState([]);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await fetch("/api/reports", { cache: "no-store" });
        const payload = await response.json();

        if (!active) return;

        if (!response.ok || payload.success === false) {
          setStatus("error");
          return;
        }

        setReports(Array.isArray(payload.reports) ? payload.reports : []);
        setStatus("ready");
      } catch {
        if (active) setStatus("error");
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  if (status === "loading") {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="status">
        <span className="sr-only">Loading your reports…</span>
        {[0, 1, 2].map((item) => (
          <div key={item} className="ds-panel h-44 animate-pulse" />
        ))}
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex items-start gap-3 rounded-md border border-danger/25 bg-danger/[0.07] p-5">
        <AlertIcon size={20} className="mt-0.5 shrink-0 text-danger" />
        <div>
          <p className="text-sm font-medium text-danger">
            Could not load your report history.
          </p>
          <p className="mt-1 text-sm text-muted">
            This is usually temporary. Refresh the page to try again.
          </p>
        </div>
      </div>
    );
  }

  if (reports.length === 0) {
    return (
      <div className="ds-panel flex flex-col items-center px-6 py-16 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-surface-raised text-faint">
          <GithubIcon size={24} />
        </span>
        <h2 className="mt-5 text-xl">No reports yet</h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          Analyze a GitHub profile and save it to see your report history here.
        </p>
        <Link href="/analyze" className="ds-btn ds-btn-primary mt-6">
          Analyze a profile
          <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reports.map((report) => {
        const profile = report.profile || {};
        const login = profile.login || profile.username || report.login;
        const tone = scoreTone(report.score);
        const grade = Number.isFinite(report.score) ? getGrade(report.score) : "—";

        return (
          <Link
            key={report._id}
            href={`/results/${login}`}
            className="ds-panel group block p-5 transition-colors hover:border-border-strong hover:bg-surface-raised"
          >
            <div className="flex items-start gap-3">
              {profile.avatar_url || profile.avatar ? (
                <Image
                  src={profile.avatar_url || profile.avatar}
                  alt=""
                  width={44}
                  height={44}
                  className="h-11 w-11 shrink-0 rounded-lg border border-border object-cover"
                />
              ) : (
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised text-faint">
                  <GithubIcon size={20} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">
                  {profile.name || `@${login}`}
                </p>
                <p className="mt-0.5 truncate text-xs text-muted">
                  @{login}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-md border px-2 py-1 text-xs font-semibold ${tone.badge}`}
              >
                {grade}
              </span>
            </div>

            <p className="mt-4 line-clamp-2 min-h-[2.5rem] text-sm leading-relaxed text-muted">
              {profile.bio || "No bio available."}
            </p>

            <div className="ds-divider my-4" />

            <div className="flex items-center justify-between text-xs text-faint">
              <span>
                {Number.isFinite(report.score) ? `${Math.round(report.score)} / 100` : "Score unavailable"}
              </span>
              <span>{formatRelative(report.generatedAt)}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
