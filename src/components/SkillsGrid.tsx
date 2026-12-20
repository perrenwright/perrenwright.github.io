import { SKILL_DOMAINS } from '../data/profile';

export function SkillsGrid() {
  return (
    <section id="skills" className="border-t border-border bg-surface py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            Verified Technical Stack
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Core capabilities across four domains
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_DOMAINS.map((group) => (
            <div
              key={group.domain}
              className="rounded-2xl border border-border bg-canvas p-5 sm:p-6"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                {group.domain}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
