import { formatNumber, formatRelative, languageColor } from "@/lib/format";
import {
  BookIcon,
  ExternalLinkIcon,
  ForkIcon,
  FolderIcon,
  StarIcon,
} from "../icons";

export default function RepositoryList({ username, repositories = [] }) {
  const featured = [...repositories]
    .sort(
      (a, b) =>
        Number(a.isFork) - Number(b.isFork) ||
        b.stars - a.stars ||
        Date.parse(b.updatedAt) - Date.parse(a.updatedAt)
    )
    .slice(0, 6);

  return (
    <section className="ds-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl">Repository highlights</h2>
          <p className="mt-1 text-sm text-muted">
            The most visible work from {repositories.length} public repositories.
          </p>
        </div>
        <a
          href={`https://github.com/${username}?tab=repositories`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary"
        >
          View all
          <ExternalLinkIcon size={12} />
        </a>
      </div>

      {featured.length > 0 ? (
        <div className="mt-5 space-y-2.5">
          {featured.map((repo) => (
            <a
              key={repo.fullName}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-md border border-border bg-surface-raised/40 p-4 transition-colors hover:border-border-strong hover:bg-surface-raised"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <FolderIcon size={14} className="text-primary" />
                    <span className="truncate text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                      {repo.name}
                    </span>
                    {repo.isFork && <span className="ds-chip">Fork</span>}
                  </div>

                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">
                    {repo.description || "No description provided."}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-faint">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: languageColor(repo.language) }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <StarIcon size={11} />
                      {formatNumber(repo.stars)}
                    </span>
                    <span className="flex items-center gap-1">
                      <ForkIcon size={11} />
                      {formatNumber(repo.forks)}
                    </span>
                    <span>Updated {formatRelative(repo.updatedAt)}</span>
                    {repo.hasReadme && (
                      <span className="flex items-center gap-1 text-primary">
                        <BookIcon size={11} />
                        README
                      </span>
                    )}
                  </div>
                </div>

                <ExternalLinkIcon
                  size={14}
                  className="mt-1 shrink-0 text-faint transition-colors group-hover:text-primary"
                />
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm leading-relaxed text-muted">
          No public repositories were found for this profile.
        </p>
      )}
    </section>
  );
}
