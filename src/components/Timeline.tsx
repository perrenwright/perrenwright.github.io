import { TIMELINE_ITEMS } from '../data/profile';

export function Timeline() {
  return (
    <section id="experience" className="border-t border-border bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Career &amp; Education
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Verified timeline
          </h2>
        </div>

        <ol className="mt-8 space-y-4">
          {TIMELINE_ITEMS.map((item) => (
            <li
              key={item.id}
              className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface p-5 sm:p-6 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs font-semibold text-accent">{item.period}</p>
                <p className="mt-1 text-sm font-semibold text-ink">{item.org}</p>
                {item.location && (
                  <p className="mt-0.5 font-mono text-xs text-ink-subtle">{item.location}</p>
                )}
              </div>

              <div className="md:col-span-9">
                <h3 className="text-base font-semibold tracking-tight text-ink sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
