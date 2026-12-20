import { EARLY_IMPACT_ITEMS } from '../data/profile';

export function EarlyImpactBand() {
  return (
    <section id="impact" className="border-t border-border bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Early-Career Automation Impact
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Measurable automation results from day one
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {EARLY_IMPACT_ITEMS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-border bg-canvas p-5 sm:p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-2xl font-bold tracking-tight text-accent tabular-nums">
                    {item.metric}
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">{item.year}</span>
                </div>
                <p className="mt-2 font-mono text-xs text-ink-muted">{item.org}</p>
                <h3 className="mt-1 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </div>

              <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                {item.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-muted border border-border"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
