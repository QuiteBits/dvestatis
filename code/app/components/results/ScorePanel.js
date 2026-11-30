import { formatRelative, getGrade, scoreTone } from "@/lib/format";
import { SparklesIcon } from "../icons";
import ScoreRing from "./ScoreRing";

export default function ScorePanel({ data }) {
  const score = data?.score;
  const grade = getGrade(score);
  const tone = scoreTone(score);
  const method = data?.scoringMethod || {};
  const objective = method.objectivePercentage ?? 40;
  const ai = method.aiPercentage ?? 60;
  const coverage = Number.isFinite(data?.coverage) ? Math.round(data.coverage) : 0;
  const evaluated = Object.values(data?.breakdown || {}).filter(
    (item) => item?.score !== null && item?.score !== undefined
  ).length;

  return (
    <section className="ds-panel overflow-hidden">
      <div className="grid gap-7 p-6 sm:p-7 md:grid-cols-[200px_minmax(0,1fr)] md:items-center">
        <div className="flex flex-col items-center">
          <ScoreRing score={score} size={188} strokeWidth={8}>
            <span className="ds-label">Overall</span>
            <span className={`mt-1 font-display text-5xl font-semibold leading-none ${tone.text}`}>
              {Number.isFinite(score) ? Math.round(score) : "—"}
            </span>
            <span className="mt-1 text-sm text-muted">out of 100</span>
          </ScoreRing>
          <span
            className={`mt-4 rounded-md border px-3 py-1 text-sm font-semibold ${tone.badge}`}
          >
            {grade} grade
          </span>
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2 ds-eyebrow">
            <SparklesIcon size={14} />
            AI verdict
          </div>

          <p className="mt-3 text-base leading-relaxed text-foreground/90">
            {data?.insights?.summary ||
              "Not enough public evidence was available to generate a summary."}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {[
              ["Weight covered", `${coverage}%`],
              ["Categories", `${evaluated}/6`],
              ["Hybrid split", `${objective}/${ai}`],
            ].map(([label, value]) => (
              <div key={label} className="ds-inset px-3 py-2.5">
                <p className="ds-label">{label}</p>
                <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-faint">
            Weighted from {objective}% objective evidence and {ai}% AI review. Scores
            are estimates based on public data, not a certification. Generated{" "}
            {formatRelative(data?.generatedAt)}.
          </p>
        </div>
      </div>
    </section>
  );
}
