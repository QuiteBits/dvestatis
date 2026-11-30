export default function ResultsLoading() {
  return (
    <div className="ds-container" role="status">
      <span className="sr-only">Generating your DEVSTATIS report…</span>

      <div className="flex animate-pulse items-center justify-between gap-4">
        <div className="h-4 w-40 rounded bg-surface-raised" />
        <div className="h-8 w-40 rounded-md bg-surface" />
      </div>

      <div className="ds-panel mt-5 animate-pulse p-6">
        <div className="flex flex-col gap-5 sm:flex-row">
          <div className="h-20 w-20 rounded-lg bg-surface-raised" />
          <div className="flex-1 space-y-3">
            <div className="h-3 w-24 rounded bg-surface-raised" />
            <div className="h-7 w-52 rounded bg-surface-raised" />
            <div className="h-3 w-full max-w-md rounded bg-surface" />
            <div className="h-3 w-64 rounded bg-surface" />
          </div>
        </div>
      </div>

      <div className="mt-4 grid animate-pulse grid-cols-2 gap-3 sm:grid-cols-4">
        {[0, 1, 2, 3].map((item) => (
          <div key={item} className="ds-panel h-24" />
        ))}
      </div>

      <div className="mt-5 grid animate-pulse gap-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(280px,1fr)]">
        <div className="space-y-5">
          <div className="ds-panel h-64" />
          <div className="ds-panel h-80" />
        </div>
        <div className="space-y-5">
          <div className="ds-panel h-56" />
          <div className="ds-panel h-56" />
        </div>
      </div>
    </div>
  );
}
