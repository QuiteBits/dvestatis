"use client";

import { useState } from "react";
import { ShieldIcon } from "./icons";

const CATEGORIES = [
  ["Repository quality", 30, "Original project depth, descriptions, topics, and licensing."],
  ["Documentation quality", 20, "README clarity, structure, setup instructions, and usefulness."],
  ["Tech diversity", 15, "Breadth and balance of languages across original work."],
  ["Development activity", 15, "Commit recency, frequency, and consistency in the last year."],
  ["Community engagement", 10, "Stars, forks, and followers as visibility signals."],
  ["Profile completeness", 10, "Filled profile fields: name, bio, company, location, blog."],
];

const RANGES = [
  { label: "90–100", name: "Excellent", tone: "text-primary border-primary/30 bg-primary/10" },
  { label: "75–89", name: "Good", tone: "text-electric border-electric/30 bg-electric/10" },
  { label: "60–74", name: "Average", tone: "text-warning border-warning/30 bg-warning/10" },
  { label: "0–59", name: "Below average", tone: "text-danger border-danger/30 bg-danger/10" },
];

const LIMITATIONS = [
  "GitHub activity cannot capture pair programming, code review, or work done outside the platform.",
  "Stars and forks reflect visibility, not technical competence or code quality.",
  "README content is self-reported and may not reflect real documentation practice.",
  "Commit frequency does not distinguish meaningful work from trivial changes.",
  "Private contributions, experience, and credentials are outside the analysis.",
];

export default function ScoreExplanation() {
  const [showLimits, setShowLimits] = useState(false);

  return (
    <section id="scoring" className="ds-section border-t border-border">
      <div className="ds-container">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="ds-eyebrow">Scoring methodology</p>
            <h2 className="mt-3 text-3xl sm:text-4xl">How the score is built.</h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              The overall score is a weighted average across six categories, blending
              objective public signals with an optional AI review of the same evidence.
              Every category is shown with its weight and reasoning in the final report.
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-md border border-warning/25 bg-warning/[0.06] p-4">
              <ShieldIcon size={17} className="mt-0.5 shrink-0 text-warning" />
              <p className="text-sm leading-relaxed text-muted">
                This score is an analytical estimate based on public GitHub evidence.
                It is not a measurement of programming ability, intelligence, or
                professional competence.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowLimits((value) => !value)}
              aria-expanded={showLimits}
              className="mt-4 text-sm font-medium text-primary transition-colors hover:text-accent"
            >
              {showLimits ? "Hide limitations" : "Read the limitations"}
            </button>

            {showLimits && (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {LIMITATIONS.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-faint" />
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-4">
            <div className="ds-panel p-5 sm:p-6">
              <h3 className="text-lg">Category weights</h3>
              <div className="mt-4 space-y-4">
                {CATEGORIES.map(([label, weight, description]) => (
                  <div key={label}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-medium text-foreground">{label}</span>
                      <span className="text-sm font-medium text-primary">{weight}%</span>
                    </div>
                    <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-primary/80"
                        style={{ width: `${weight * 3}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-sm text-muted">{description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="ds-panel p-5 sm:p-6">
              <h3 className="text-lg">Score ranges</h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {RANGES.map((range) => (
                  <div key={range.label} className={`rounded-md border px-3 py-3 ${range.tone}`}>
                    <p className="font-display text-xl font-semibold leading-none">
                      {range.label}
                    </p>
                    <p className="mt-1.5 text-xs">{range.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
