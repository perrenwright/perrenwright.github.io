import { ArrowUpRight, Lock, Globe, FlaskConical } from 'lucide-react';
import type { Project, ProjectKind } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onOpen: (projectId: string, triggerElement: HTMLButtonElement) => void;
}

function getKindBadgeClasses(kind: ProjectKind): string {
  if (kind === 'NDA-Safe Case Study') {
    return 'border-amber-700/25 bg-amber-500/10 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200';
  }
  if (kind === 'Public Repo' || kind === 'Public Workflow' || kind === 'Public Project' || kind === 'Hackathon PoC') {
    return 'border-accent/25 bg-accent-soft text-accent';
  }
  return 'border-border-strong bg-surface-subtle text-ink-muted';
}

function KindIcon({ kind }: { kind: ProjectKind }) {
  if (kind === 'NDA-Safe Case Study') {
    return <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  if (kind === 'Applied Research' || kind === 'Academic Research' || kind === 'Capstone Project') {
    return <FlaskConical className="h-3 w-3 shrink-0" aria-hidden="true" />;
  }
  return <Globe className="h-3 w-3 shrink-0" aria-hidden="true" />;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <article className="h-full">
      <button
        type="button"
        data-project-card={project.id}
        aria-haspopup="dialog"
        onClick={(event) => onOpen(project.id, event.currentTarget)}
        className="group flex h-full w-full flex-col justify-between rounded-2xl border border-border bg-surface p-5 text-left transition-all hover:border-accent/60 hover:shadow-md sm:p-6"
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${getKindBadgeClasses(project.kind)}`}
            >
              <KindIcon kind={project.kind} />
              <span>{project.kind}</span>
            </span>
            <span className="font-mono text-xs text-ink-subtle">{project.year}</span>
          </div>

          <p className="mt-3 font-mono text-xs text-ink-muted">{project.org}</p>

          <h3 className="mt-1.5 text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
        </div>

        <div className="mt-5 pt-4 border-t border-border">
          <p className="text-xs font-medium leading-relaxed text-ink">
            {project.highlight}
          </p>

          <div className="mt-3 flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {project.tracks.map((track) => (
                <span
                  key={track}
                  className="rounded-md bg-surface-subtle px-2 py-0.5 text-[11px] font-medium text-ink-muted"
                >
                  {track}
                </span>
              ))}
            </div>

            <span
              aria-hidden="true"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-accent transition-transform group-hover:translate-x-0.5"
            >
              <span>Inspect</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    </article>
  );
}
