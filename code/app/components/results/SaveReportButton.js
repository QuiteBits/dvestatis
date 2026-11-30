"use client";

import { useState } from "react";
import Link from "next/link";
import { BookmarkIcon, CheckIcon } from "../icons";

export default function SaveReportButton({ data, username }) {
  const [status, setStatus] = useState("idle");

  async function save() {
    if (status === "saving" || status === "saved") return;

    setStatus("saving");

    const { profile, statistics, score, breakdown, scoringMethod, coverage, aiAvailable, insights, repositories } =
      data || {};

    const reportData = {
      login: profile?.username || username,
      profile,
      statistics,
      score,
      breakdown,
      scoringMethod,
      coverage,
      aiAvailable,
      insights,
      repositories,
    };

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportData }),
      });
      const payload = await response.json();

      if (response.status === 401) {
        setStatus("auth");
        return;
      }

      if (response.status === 409 || response.ok) {
        setStatus("saved");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "auth") {
    return (
      <Link
        href={`/login?next=${encodeURIComponent(`/results/${username}`)}`}
        className="ds-btn ds-btn-secondary"
      >
        <BookmarkIcon size={14} />
        Sign in to save
      </Link>
    );
  }

  const label = {
    idle: "Save report",
    saving: "Saving…",
    saved: "Saved",
    error: "Retry saving",
  }[status];

  return (
    <button
      type="button"
      onClick={save}
      disabled={status === "saving" || status === "saved"}
      className="ds-btn ds-btn-secondary"
    >
      {status === "saved" ? (
        <CheckIcon size={14} className="text-success" />
      ) : (
        <BookmarkIcon size={14} />
      )}
      {label}
    </button>
  );
}
