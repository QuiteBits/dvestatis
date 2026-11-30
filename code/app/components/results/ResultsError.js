import Link from "next/link";
import { AlertIcon, ArrowLeft, ArrowRight } from "@/app/components/icons";

export default function ResultsError({ username, title, message, detail }) {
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
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-md border border-warning/25 bg-warning/10 text-warning">
          <AlertIcon size={22} />
        </span>
        <h1 className="mt-5 text-2xl">{title}</h1>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          {message}
        </p>
        {detail && (
          <p className="mx-auto mt-4 max-w-md rounded-md border border-border bg-surface-raised px-3 py-2 text-sm leading-relaxed text-muted">
            {detail}
          </p>
        )}
        <div className="mt-7 flex flex-col justify-center gap-2 sm:flex-row">
          <a
            href={`/results/${encodeURIComponent(username)}`}
            className="ds-btn ds-btn-primary"
          >
            Try again
            <ArrowRight size={14} />
          </a>
          <Link href="/analyze" className="ds-btn ds-btn-secondary">
            Analyze another profile
          </Link>
        </div>
      </div>
    </div>
  );
}
