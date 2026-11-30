const heatLevels = [
  "bg-white/[0.05]",
  "bg-primary/25",
  "bg-primary/50",
  "bg-primary/75",
  "bg-primary",
];

const heatmap = Array.from({ length: 168 }, (_, index) => {
  const column = Math.floor(index / 7);
  const row = index % 7;
  const noise =
    Math.abs(Math.sin(column * 12.9898 + row * 78.233) * 43758.5453) % 1;
  if (noise > 0.84) return 4;
  if (noise > 0.64) return 3;
  if (noise > 0.4) return 2;
  if (noise > 0.18) return 1;
  return 0;
});

const categories = [
  { label: "Repository quality", value: 92 },
  { label: "Documentation", value: 86 },
  { label: "Tech diversity", value: 78 },
  { label: "Activity", value: 88 },
  { label: "Community", value: 71 },
  { label: "Profile", value: 95 },
];

const languages = [
  { name: "TypeScript", value: 42, color: "#3178c6" },
  { name: "Python", value: 28, color: "#3572a5" },
  { name: "Go", value: 18, color: "#00add8" },
  { name: "Other", value: 12, color: "#3a3a48" },
];

export default function DashboardPreview({ className = "" }) {
  return (
    <div className={`relative min-w-0 ${className}`} aria-hidden="true">
      <div className="overflow-hidden rounded-lg border border-border-strong bg-surface shadow-panel">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <span className="text-xs font-medium text-muted">Developer report</span>
          <span className="ds-chip !py-0.5">Sample</span>
        </div>

        <div className="space-y-4 p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 font-display text-sm font-semibold text-primary">
              T
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">torvalds</p>
              <p className="truncate text-xs text-faint">Open source maintainer</p>
            </div>
            <span className="rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
              A
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              ["92", "Score"],
              ["128", "Repos"],
              ["12.5k", "Stars"],
            ].map(([value, label]) => (
              <div key={label} className="ds-inset px-3 py-2.5">
                <p className="font-display text-xl font-semibold leading-none text-foreground">
                  {value}
                </p>
                <p className="mt-1.5 text-xs text-faint">{label}</p>
              </div>
            ))}
          </div>

          <div className="ds-inset p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs font-medium text-foreground">Category breakdown</p>
              <span className="text-xs text-faint">6 weighted</span>
            </div>
            <div className="space-y-2.5">
              {categories.map((category) => (
                <div key={category.label}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted">{category.label}</span>
                    <span className="font-medium text-foreground">{category.value}</span>
                  </div>
                  <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${category.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="ds-inset p-3.5">
              <p className="mb-2.5 text-xs font-medium text-foreground">Language mix</p>
              <div className="flex h-1.5 overflow-hidden rounded-full bg-white/[0.05]">
                {languages.map((language) => (
                  <span
                    key={language.name}
                    style={{ width: `${language.value}%`, backgroundColor: language.color }}
                  />
                ))}
              </div>
              <ul className="mt-3 space-y-1.5">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-1.5 text-muted">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: language.color }}
                      />
                      {language.name}
                    </span>
                    <span className="text-foreground">{language.value}%</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ds-inset p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-medium text-foreground">Activity</p>
                <span className="text-xs text-faint">Last year</span>
              </div>
              <div className="grid grid-flow-col grid-rows-7 gap-[3px]">
                {heatmap.map((level, index) => (
                  <span
                    key={index}
                    className={`h-[6px] w-[6px] rounded-[1px] ${heatLevels[level]}`}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-faint">Contribution consistency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
