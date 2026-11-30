import { BarChartIcon, FileIcon, GithubIcon } from "./icons";

const steps = [
  {
    number: "01",
    icon: GithubIcon,
    title: "Enter a profile",
    description:
      "Paste any public GitHub username. No account or connection is needed to generate a report.",
  },
  {
    number: "02",
    icon: BarChartIcon,
    title: "We analyze the evidence",
    description:
      "Six categories are scored from repositories, READMEs, languages, activity, community, and profile details.",
  },
  {
    number: "03",
    icon: FileIcon,
    title: "Read the report",
    description:
      "Get a weighted score, category reasoning, and practical next steps grounded in observable data.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="ds-section border-t border-border">
      <div className="ds-container">
        <p className="ds-eyebrow">How it works</p>
        <h2 className="mt-3 text-3xl sm:text-4xl">A transparent process.</h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          From username to report in three steps, with the scoring logic explained
          alongside the result.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <article key={step.number} className="ds-panel p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface-raised text-primary">
                  <step.icon size={19} />
                </span>
                <span className="font-display text-2xl font-semibold text-border-strong">
                  {step.number}
                </span>
              </div>
              <h3 className="mt-5 text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
