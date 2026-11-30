import FeatureCard from "./FeatureCard";
import { BarChartIcon, BoltIcon, CodeIcon, PieIcon } from "./icons";

const features = [
  {
    icon: BarChartIcon,
    title: "Profile analytics",
    description:
      "A structured overview of your public profile, followers, and repository footprint.",
  },
  {
    icon: CodeIcon,
    title: "Repository intelligence",
    description:
      "See which projects carry your work, with stars, forks, topics, and documentation signals.",
  },
  {
    icon: PieIcon,
    title: "Language insights",
    description:
      "Understand the languages you actually work with, measured from repository bytes.",
  },
  {
    icon: BoltIcon,
    title: "Contribution patterns",
    description:
      "Review commit recency and consistency across your original repositories.",
  },
];

export default function Features() {
  return (
    <section id="features" className="ds-section border-t border-border">
      <div className="ds-container">
        <p className="ds-eyebrow">Features</p>
        <h2 className="mt-3 max-w-2xl text-3xl sm:text-4xl">
          Understand more than your commit history.
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Every section of a DEVSTATIS report is built from a specific, explainable
          signal — not a black-box number.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
