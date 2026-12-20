import { VERIFIED_METRICS } from '../data/profile';

export function MetricsStrip() {
  return (
    <section
      aria-label="Verified career metrics"
      className="border-b border-border bg-surface"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {VERIFIED_METRICS.map((metric) => (
            <li
              key={metric.label}
              className="flex flex-col justify-between rounded-xl border border-border bg-canvas px-3 py-3"
            >
              <span className="font-mono text-lg font-semibold tracking-tight text-accent tabular-nums sm:text-xl">
                {metric.value}
              </span>
              <span className="mt-1 text-xs font-medium leading-snug text-ink-muted">
                {metric.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
