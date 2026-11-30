"use client";

import Link from "next/link";
import { AlertIcon, ArrowLeft, ArrowRight } from "@/app/components/icons";

export default function ResultsErrorBoundary({ error, reset }) {
  return (
    <div className="ds-container">
      <Link
        href="/analyze"
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft size={14} />
        Back to analyzer
      </Link>

      <div className="ds-panel mx-auto mt-6 max-w-xl px-6 py-12 text-center sm:px-10">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-danger/25 bg-danger/10 text-danger">
          <AlertIcon size={22} />
        </span>
        <h1 className="mt-5 text-2xl">Something went wrong</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          The report could not be displayed. This is usually temporary.
        </p>
        <p className="mx-auto mt-4 max-w-md break-words rounded-md border border-border bg-surface-raised px-3 py-2 text-sm text-muted">
          {error?.message || "Unknown rendering error."}
        </p>
        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <button type="button" onClick={() => reset()} className="ds-btn ds-btn-primary">
            Try again
          </button>
          <Link href="/analyze" className="ds-btn ds-btn-secondary">
            <ArrowRight size={14} />
            Analyze another profile
          </Link>
        </div>
      </div>
    </div>
  );
}
