import { Copy, ExternalLink, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface FooterProps {
  onCopyEmail: () => void;
}

export function Footer({ onCopyEmail }: FooterProps) {
  return (
    <footer id="contact" className="border-t border-border bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink">
              Let&apos;s connect
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-muted">
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onCopyEmail}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy {PROFILE.email}</span>
            </button>

            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
            >
              <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
            >
              <span>LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
            >
              <span>GitHub</span>
              <ExternalLink className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 font-mono text-xs text-ink-subtle sm:flex-row">
          <p>{PROFILE.name} · Developer Portfolio</p>
          <p>{PROFILE.githubSummary}</p>
        </div>
      </div>
    </footer>
  );
}
