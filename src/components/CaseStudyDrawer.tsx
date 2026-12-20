import { useEffect, useId, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Link2,
  Lock,
  X,
} from 'lucide-react';
import type { Project } from '../data/projects';

interface CaseStudyDrawerProps {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
  onCopyShareLink: (projectId: string) => void;
  toastMessage?: string | null;
}

export function CaseStudyDrawer({
  project,
  projects,
  onClose,
  onSelectProject,
  onCopyShareLink,
  toastMessage,
}: CaseStudyDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();

  const currentIndex = project
    ? projects.findIndex((item) => item.id === project.id)
    : -1;

  const canStep = projects.length > 1 && currentIndex !== -1;

  const goPrev = () => {
    if (!canStep) return;
    const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
    onSelectProject(projects[prevIndex].id);
  };

  const goNext = () => {
    if (!canStep) return;
    const nextIndex = (currentIndex + 1) % projects.length;
    onSelectProject(projects[nextIndex].id);
  };

  // Sync native <dialog> open/close modal state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') {
          dialog.showModal();
        } else {
          dialog.setAttribute('open', '');
        }
      }
      closeButtonRef.current?.focus();
    } else if (dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [project]);

  // Safari / non-closedBy light-dismiss fallback (pointerdown + pointerup outside dialog box)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return;
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return false;
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        onClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [project, onClose]);

  // Keyboard navigation (ArrowLeft, ArrowRight, Escape fallback)
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (projects.length > 1 && currentIndex !== -1) {
          const nextIndex = (currentIndex + 1) % projects.length;
          onSelectProject(projects[nextIndex].id);
        }
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (projects.length > 1 && currentIndex !== -1) {
          const prevIndex = (currentIndex - 1 + projects.length) % projects.length;
          onSelectProject(projects[prevIndex].id);
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, projects, currentIndex, onSelectProject, onClose]);

  const supportsNativeShowModal =
    typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function';

  const dialogExtraProps: Record<string, string | boolean> = {
    closedby: 'any',
  };
  if (!supportsNativeShowModal) {
    dialogExtraProps['aria-modal'] = 'true';
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (project) onClose();
      }}
      onClick={(event) => {
        // Light-dismiss click fallback for environments without PointerEvent support
        if (event.target === dialogRef.current) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            const inside =
              event.clientX >= rect.left &&
              event.clientX <= rect.right &&
              event.clientY >= rect.top &&
              event.clientY <= rect.bottom;
            if (!inside) onClose();
          }
        }
      }}
      className="case-study-dialog"
      {...dialogExtraProps}
    >
      {project && (
        <div className="flex h-full flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-canvas px-5 py-4 sm:px-6">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                disabled={!canStep}
                aria-label="Previous project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                disabled={!canStep}
                aria-label="Next project"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle disabled:opacity-40"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {currentIndex !== -1 && (
                <span className="ml-1 font-mono text-xs text-ink-muted tabular-nums">
                  {currentIndex + 1} / {projects.length}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[11px] text-ink-subtle sm:inline">
                ← / → cycle · Esc close
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${
                  project.kind === 'NDA-Safe Case Study'
                    ? 'border-amber-700/25 bg-amber-500/10 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200'
                    : 'border-accent/25 bg-accent-soft text-accent'
                }`}
              >
                {project.kind === 'NDA-Safe Case Study' && (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{project.kind}</span>
              </span>
              <span className="font-mono text-xs text-ink-muted">
                {project.org} · {project.year}
              </span>
            </div>

            <h2
              id={titleId}
              className="mt-4 text-2xl font-bold leading-tight tracking-tight text-ink"
            >
              {project.title}
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.tracks.map((track) => (
                <span
                  key={track}
                  className="rounded-md border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-ink"
                >
                  {track}
                </span>
              ))}
            </div>

            <div className="mt-6 space-y-6">
              <section>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Context &amp; Problem
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {project.context}
                </p>
              </section>

              <section>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Engineering Approach
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {project.approach}
                </p>
              </section>

              <section className="rounded-xl border border-accent/25 bg-accent-soft p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                  Verified Outcome
                </h3>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink">
                  {project.outcome}
                </p>
              </section>

              <section>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-subtle">
                  Verified Tech Stack
                </h3>
                <ul className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg border border-border bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </section>

              {project.kind === 'NDA-Safe Case Study' && (
                <p className="rounded-lg border border-border bg-canvas px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
                  NDA-Safe Enterprise Summary: Describes verified architectural patterns and
                  outcomes only — zero proprietary business logic, internal URLs, system IDs, or
                  confidential screenshots.
                </p>
              )}
            </div>
          </div>

          <div className="border-t border-border bg-canvas px-5 py-4 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onCopyShareLink(project.id)}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
              >
                <Link2 className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Copy Share Link</span>
              </button>

              {project.isPublic && project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  <span>View on GitHub</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-xs text-ink-subtle">
                  {project.kind === 'NDA-Safe Case Study'
                    ? 'Private enterprise codebase'
                    : 'Research / capstone archive'}
                </span>
              )}
            </div>

            <div
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="mt-2 min-h-[1rem] font-mono text-xs text-accent"
            >
              {toastMessage ?? ''}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
