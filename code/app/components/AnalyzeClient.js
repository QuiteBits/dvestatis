"use client";

import {
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ChartIcon,
  ClockIcon,
  FolderIcon,
  GithubIcon,
  SearchIcon,
  SparklesIcon,
  TargetIcon,
  XIcon,
} from "./icons";

const RECENT_KEY = "devstatis:recent-reports";
const RECENT_EVENT = "devstatis:recent-updated";
const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

const highlights = [
  {
    icon: ChartIcon,
    title: "Six-category score",
    description:
      "Repositories, docs, tech range, activity, community, and profile.",
  },
  {
    icon: SparklesIcon,
    title: "AI-written review",
    description:
      "A qualitative summary backed by the public evidence in the profile.",
  },
  {
    icon: FolderIcon,
    title: "Repository intelligence",
    description:
      "Language mix, stars, forks, documentation, and recent activity.",
  },
  {
    icon: TargetIcon,
    title: "Actionable next steps",
    description: "Specific strengths, gaps, and improvements you can act on.",
  },
];

function normalizeUsername(value) {
  let username = value.trim();
  username = username.replace(/^@/, "");
  username = username.replace(/^https?:\/\/(www\.)?github\.com\//i, "");
  return username.split(/[/?#]/)[0];
}

function parseRecent(raw) {
  try {
    const stored = JSON.parse(raw || "[]");
    if (!Array.isArray(stored)) return [];
    return stored
      .filter((item) => typeof item === "string" && USERNAME_PATTERN.test(item))
      .slice(0, 6);
  } catch {
    return [];
  }
}

function subscribeRecent(callback) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(RECENT_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(RECENT_EVENT, handler);
  };
}

function getRecentSnapshot() {
  try {
    return localStorage.getItem(RECENT_KEY) || "[]";
  } catch {
    return "[]";
  }
}

function getServerRecentSnapshot() {
  return "[]";
}

function saveRecent(entries) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify(entries));
    window.dispatchEvent(new Event(RECENT_EVENT));
  } catch {
    return;
  }
}

export default function AnalyzeClient({ user = null }) {
  const router = useRouter();
  const inputRef = useRef(null);
  const [username, setUsername] = useState(user?.login || "");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const recentRaw = useSyncExternalStore(
    subscribeRecent,
    getRecentSnapshot,
    getServerRecentSnapshot
  );
  const recent = useMemo(() => parseRecent(recentRaw), [recentRaw]);

  function remember(name) {
    const current = parseRecent(getRecentSnapshot());
    const next = [
      name,
      ...current.filter((item) => item.toLowerCase() !== name.toLowerCase()),
    ].slice(0, 6);
    saveRecent(next);
  }

  function clearRecent() {
    saveRecent([]);
  }

  function handleSubmit(event) {
    event.preventDefault();

    const clean = normalizeUsername(username);

    if (!clean) {
      setError("Enter a GitHub username to analyze.");
      inputRef.current?.focus();
      return;
    }

    if (!USERNAME_PATTERN.test(clean)) {
      setError(
        "That doesn't look like a GitHub username. Use letters, numbers, and hyphens."
      );
      inputRef.current?.focus();
      return;
    }

    setError("");
    setSubmitting(true);
    remember(clean);
    router.push(`/results/${clean}`);
  }

  return (
    <div className="ds-container">
      <div className="mx-auto max-w-2xl text-center">
        <p className="ds-eyebrow">Profile analyzer</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">
          Turn a GitHub profile into a{" "}
          <span className="text-primary">clear report.</span>
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Enter any public GitHub username. We review repositories, documentation,
          languages, and recent activity, then combine objective signals with an AI
          review.
        </p>
      </div>

      {user && (
        <div className="mx-auto mt-8 flex max-w-2xl flex-col gap-3 rounded-md border border-primary/25 bg-primary/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            {user.avatar ? (
              <Image
                src={user.avatar}
                alt=""
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-border object-cover"
              />
            ) : (
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold uppercase text-primary">
                {user.login.slice(0, 1)}
              </span>
            )}
            <div>
              <p className="text-sm font-medium text-foreground">
                Signed in as @{user.login}
              </p>
              <p className="text-xs text-muted">Your username is ready to analyze.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setUsername(user.login);
              setError("");
              inputRef.current?.focus();
            }}
            className="ds-btn ds-btn-secondary shrink-0"
          >
            Use my profile
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-2xl">
        <div className="flex flex-col gap-2 rounded-md border border-border-strong bg-surface p-2 transition-colors focus-within:border-primary/60 sm:flex-row">
          <label
            htmlFor="github-username"
            className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-md bg-background px-3"
          >
            <GithubIcon size={17} className="shrink-0 text-faint" />
            <span className="hidden shrink-0 text-sm text-faint sm:inline">
              github.com/
            </span>
            <input
              ref={inputRef}
              id="github-username"
              name="username"
              type="text"
              value={username}
              onChange={(event) => {
                setUsername(event.target.value);
                if (error) setError("");
              }}
              placeholder="torvalds"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={120}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "username-error" : undefined}
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-faint"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="ds-btn ds-btn-primary h-12 px-5"
          >
            <SearchIcon size={16} />
            {submitting ? "Opening report…" : "Analyze profile"}
            <ArrowRight size={15} />
          </button>
        </div>

        <p className="mt-3 text-center text-sm text-muted">
          Works with any public GitHub account. No login required.
          {!user && (
            <>
              {" "}
              <Link
                href="/login?next=/analyze"
                className="font-medium text-primary transition-colors hover:text-accent"
              >
                Sign in to save your reports
              </Link>
              .
            </>
          )}
        </p>

        {error && (
          <p
            id="username-error"
            role="alert"
            className="mt-3 text-center text-sm text-danger"
          >
            {error}
          </p>
        )}

        {recent.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="ds-label">Recent</span>
            {recent.map((name) => (
              <Link
                key={name}
                href={`/results/${name}`}
                onClick={() => remember(name)}
                className="ds-chip transition-colors hover:border-primary/40 hover:text-foreground"
              >
                @{name}
              </Link>
            ))}
            <button
              type="button"
              onClick={clearRecent}
              aria-label="Clear recent reports"
              className="rounded p-1 text-faint transition-colors hover:text-foreground"
            >
              <XIcon size={13} />
            </button>
          </div>
        )}
      </form>

      <div className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((highlight) => {
          const HighlightIcon = highlight.icon;
          return (
            <div key={highlight.title} className="ds-panel p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
                <HighlightIcon size={16} />
              </span>
              <p className="mt-4 text-sm font-medium text-foreground">{highlight.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {highlight.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-md border border-border bg-surface/60 p-4">
        <ClockIcon size={16} className="mt-0.5 shrink-0 text-primary" />
        <p className="text-sm leading-relaxed text-muted">
          Analysis runs live against GitHub and usually takes 30–60 seconds. We only
          read public profile data — never private repositories or write permissions.
        </p>
      </div>
    </div>
  );
}
