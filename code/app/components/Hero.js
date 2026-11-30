import Link from "next/link";
import DashboardPreview from "./DashboardPreview";
import { ArrowRight } from "./icons";

export default function Hero() {
  return (
    <section id="product" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[720px] rounded-full bg-primary/[0.06] blur-[120px]"
      />

      <div className="ds-container relative grid items-center gap-12 pb-20 pt-28 sm:pt-32 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-24 lg:pt-36">
        <div>
          <p className="ds-eyebrow">GitHub profile analytics</p>

          <h1 className="mt-4 text-4xl sm:text-5xl">
            Your GitHub activity,
            <br />
            <span className="text-primary">decoded.</span>
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Turn a public profile into a clear, evidence-based report. Understand
            your repositories, languages, and contribution patterns — and see the
            reasoning behind every score.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/analyze" className="ds-btn ds-btn-primary px-5 py-3">
              Analyze your GitHub
              <ArrowRight size={16} />
            </Link>
            <Link href="#features" className="ds-btn ds-btn-secondary px-5 py-3">
              Explore features
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-faint">
            <span>No login required</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Public data only</span>
            <span className="h-1 w-1 rounded-full bg-border-strong" />
            <span>Six scored categories</span>
          </div>
        </div>

        <DashboardPreview className="lg:order-2" />
      </div>
    </section>
  );
}
