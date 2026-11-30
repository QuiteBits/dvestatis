import Link from "next/link";
import { ArrowRight } from "./icons";

export default function FinalCTA() {
  return (
    <section className="ds-section">
      <div className="ds-container">
        <div className="ds-panel-raised overflow-hidden">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-10">
            <div>
              <p className="ds-eyebrow">Get started</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">
                Your GitHub has more to tell.
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
                Generate a complete developer report in one step: weighted scoring,
                category reasoning, AI-written insights, and a breakdown of your
                repositories and languages.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link href="/analyze" className="ds-btn ds-btn-primary px-5 py-3">
                  Analyze a profile
                  <ArrowRight size={16} />
                </Link>
                <Link href="#scoring" className="ds-btn ds-btn-secondary px-5 py-3">
                  See how scoring works
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 lg:grid-cols-1">
              {[
                ["6", "weighted categories"],
                ["100%", "public data sources"],
                ["1", "clear, shareable report"],
              ].map(([value, label]) => (
                <div key={label} className="ds-inset px-4 py-4 lg:flex lg:items-center lg:gap-4">
                  <p className="font-display text-2xl font-semibold text-primary">{value}</p>
                  <p className="mt-1 text-sm text-muted lg:mt-0">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
