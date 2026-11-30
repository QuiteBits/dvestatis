import { formatRelative, scoreTone } from "@/lib/format";
import { BoltIcon } from "../icons";

export default function ActivityCard({ activity }) {
  const data = activity || {};
  const score = data.score;
  const tone = scoreTone(score);
  const commits = [...(data.latestCommits || [])].sort(
    (a, b) => Date.parse(b.latestCommitDate) - Date.parse(a.latestCommitDate)
  );

  return (
    <section className="ds-panel p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-medium">
            <BoltIcon size={15} className="text-primary" />
            Recent activity
          </h2>
          <p className="mt-1 text-sm text-faint">Sampled from original repositories</p>
        </div>
        <span className={`rounded-md border px-2 py-1 text-sm font-semibold ${tone.badge}`}>
          {Number.isFinite(score) ? Math.round(score) : "—"}
        </span>
      </div>

      {data.analyzedRepositories > 0 ? (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {[
              ["≤ 90 days", `${data.activeWithin90Days}/${data.sampledRepositories}`],
              ["≤ 1 year", `${data.activeWithin365Days}/${data.sampledRepositories}`],
              ["Coverage", `${data.coverage ?? 0}%`],
            ].map(([label, value]) => (
              <div key={label} className="ds-inset px-2.5 py-2">
                <p className="ds-label">{label}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>

          <ul className="mt-4 space-y-3">
            {commits.slice(0, 4).map((commit) => {
              const repoName = commit.repository?.split("/")[1] || commit.repository;
              return (
                <li key={commit.repository} className="border-b border-border pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-sm font-medium text-foreground">
                      {repoName}
                    </span>
                    <span className="shrink-0 text-xs text-faint">
                      {formatRelative(commit.latestCommitDate)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-faint">
                    {commit.commitsWithin365Days} sampled commits · {commit.activeMonths} active months
                  </p>
                </li>
              );
            })}
          </ul>

          <p className="mt-4 border-t border-border pt-3 text-sm leading-relaxed text-faint">
            Commit samples can be truncated. Activity is not a measure of code quality.
          </p>
        </>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-muted">
          No recent commit data was found in the sampled repositories.
        </p>
      )}
    </section>
  );
}
