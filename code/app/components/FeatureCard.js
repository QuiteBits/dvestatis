export default function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="ds-panel p-5 transition-colors hover:border-border-strong hover:bg-surface-raised">
      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/20 bg-primary/10 text-primary">
        <Icon size={18} />
      </span>
      <h3 className="mt-5 text-lg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}
