import { scoreTone } from "@/lib/format";
import { CATEGORIES } from "./categories";

export default function CategoryGrid({ data }) {
  const breakdown = data?.breakdown || {};
  const categoryInsights = data?.insights?.categoryInsights || {};

  return (
    <section className="ds-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl">Category breakdown</h2>
          <p className="mt-1 text-sm text-muted">
            Each category blends objective signals with the AI review.
          </p>
        </div>
        <span className="ds-chip">6 weighted categories</span>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {CATEGORIES.map((category) => {
          const item = breakdown[category.key] || {};
          const insight = categoryInsights[category.key];
          const score = item.score;
          const tone = scoreTone(score);
          const CategoryIcon = category.icon;

          return (
            <article key={category.key} className="ds-inset p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface-raised text-muted">
                    <CategoryIcon size={15} />
                  </span>
                  <p className="truncate text-sm font-medium text-foreground">
                    {category.label}
                  </p>
                </div>
                <span className={`font-display text-xl font-semibold leading-none ${tone.text}`}>
                  {Number.isFinite(score) ? Math.round(score) : "—"}
                </span>
              </div>

              <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className={`h-full rounded-full transition-[width] duration-700 ${tone.bar}`}
                  style={{
                    width: `${
                      Number.isFinite(score) ? Math.max(0, Math.min(100, score)) : 0
                    }%`,
                  }}
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-faint">
                <span>Objective {item.objectiveScore ?? "—"}</span>
                <span>AI {item.aiScore ?? "—"}</span>
                <span className="ml-auto">Weight {item.weight ?? "—"}%</span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {insight?.reasoning || category.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
