import { ArrowDownRight, Copy, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE, TRACK_SUMMARIES } from '../data/profile';
import type { Track } from '../data/projects';

interface HeroProps {
  onCopyEmail: () => void;
  onSelectTrack: (track: Track) => void;
}

export function Hero({ onCopyEmail, onSelectTrack }: HeroProps) {
  const handleTrackJump = (track: Track) => {
    onSelectTrack(track);
    const workSection = document.getElementById('work');
    if (workSection && typeof workSection.scrollIntoView === 'function') {
      workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="border-b border-border bg-canvas">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
              <span>{PROFILE.role}</span>
              <span aria-hidden="true" className="text-border-strong">
                /
              </span>
              <span className="inline-flex items-center gap-1 text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>

            <h1
              id="hero-heading"
              tabIndex={-1}
              className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
            >
              {PROFILE.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {PROFILE.positioning}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
              >
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy {PROFILE.email}</span>
              </button>

              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-subtle"
              >
                <span>View 12 Case Studies</span>
                <ArrowDownRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-muted">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
              </a>
              <span className="font-mono text-xs text-ink-subtle">{PROFILE.githubSummary}</span>
              <span aria-hidden="true" className="text-border-strong">
                ·
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside
            aria-label="Target engineering tracks"
            className="rounded-2xl border border-border bg-surface p-5 shadow-sm sm:p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Target Role Tracks
              </h2>
              <span className="font-mono text-xs text-accent">Filter work</span>
            </div>

            <ul className="mt-3 divide-y divide-border">
              {TRACK_SUMMARIES.map((item) => (
                <li key={item.track} className="py-2.5 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() => handleTrackJump(item.track)}
                    className="group flex w-full flex-col rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-surface-subtle"
                  >
                    <span className="flex items-center justify-between text-sm font-semibold text-ink group-hover:text-accent">
                      <span>{item.track}</span>
                      <ArrowDownRight
                        className="h-3.5 w-3.5 text-ink-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                      {item.focus}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
