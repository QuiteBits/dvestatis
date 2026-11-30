import { ShieldIcon } from "./icons";

export default function Disclaimer() {
  return (
    <section className="pb-16">
      <div className="ds-container">
        <div className="flex flex-col gap-3 rounded-md border border-border bg-surface/60 p-4 sm:flex-row sm:items-start">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-surface-raised text-primary">
            <ShieldIcon size={16} />
          </span>
          <p className="text-sm leading-relaxed text-muted">
            <span className="font-medium text-foreground">Disclaimer.</span> DEVSTATIS
            is an independent analysis tool. Reports are estimates derived from public
            GitHub activity and are not endorsements, valuations, or official
            assessments of a developer&apos;s skills or worth.
          </p>
        </div>
      </div>
    </section>
  );
}
