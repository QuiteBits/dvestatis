import { AlertIcon, CheckIcon, SparklesIcon, TargetIcon } from "../icons";

function FeedbackList({ title, description, items = [], icon: ListIcon, iconClassName }) {
  return (
    <div className="ds-inset p-4">
      <div className="flex items-center gap-2.5">
        <span className={`flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface-raised ${iconClassName}`}>
          <ListIcon size={14} />
        </span>
        <div>
          <h3 className="text-sm font-medium text-foreground">{title}</h3>
          <p className="text-xs text-faint">{description}</p>
        </div>
      </div>

      {items.length > 0 ? (
        <ul className="mt-4 space-y-2.5">
          {items.map((item, index) => (
            <li key={`${item}-${index}`} className="flex gap-2 text-sm leading-relaxed text-muted">
              <span className={`mt-2 h-1 w-1 shrink-0 rounded-full bg-current ${iconClassName}`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-sm leading-relaxed text-faint">
          No evidence-based notes were generated for this section.
        </p>
      )}
    </div>
  );
}

export default function InsightSection({ insights, aiAvailable = true }) {
  const strengths = insights?.strengths || [];
  const improvements = insights?.improvements || [];
  const recommendations = insights?.recommendations || [];

  return (
    <section className="ds-panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 ds-eyebrow">
          <SparklesIcon size={14} />
          AI review
        </div>
        {!aiAvailable && (
          <span className="ds-chip border-warning/30 text-warning">
            Objective-only report
          </span>
        )}
      </div>

      <h2 className="mt-2 text-xl">What stands out</h2>
      <p className="mt-1 text-sm text-muted">
        Qualitative feedback grounded in the public evidence supplied to the model.
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <FeedbackList
          title="Strengths"
          description="What is working well"
          items={strengths}
          icon={CheckIcon}
          iconClassName="text-primary"
        />
        <FeedbackList
          title="Growth areas"
          description="Where the profile can improve"
          items={improvements}
          icon={AlertIcon}
          iconClassName="text-warning"
        />
      </div>

      <div className="mt-4 rounded-md border border-primary/20 bg-primary/[0.04] p-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-primary/25 bg-primary/10 text-primary">
            <TargetIcon size={14} />
          </span>
          <div>
            <h3 className="text-sm font-medium text-foreground">
              Recommended next steps
            </h3>
            <p className="text-xs text-faint">
              Practical actions supported by this report
            </p>
          </div>
        </div>

        {recommendations.length > 0 ? (
          <ol className="mt-4 space-y-2.5">
            {recommendations.map((item, index) => (
              <li key={`${item}-${index}`} className="flex gap-3 text-sm leading-relaxed text-muted">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-xs font-semibold text-primary">
                  {index + 1}
                </span>
                <span className="pt-0.5">{item}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-4 text-sm leading-relaxed text-faint">
            No recommendations were generated for this profile.
          </p>
        )}
      </div>
    </section>
  );
}
