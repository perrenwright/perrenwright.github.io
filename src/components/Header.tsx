import { useState } from 'react';
import { Copy, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { ResolvedTheme } from '../hooks/useTheme';

interface HeaderProps {
  theme: ResolvedTheme;
  onToggleTheme: () => void;
  onCopyEmail: () => void;
}

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#impact', label: 'Early Impact' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export function Header({ theme, onToggleTheme, onCopyEmail }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const nextThemeLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-canvas/90 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex min-h-[36px] items-center gap-2.5 text-ink no-underline transition-opacity hover:opacity-85"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-mono text-xs font-semibold tracking-tight text-accent-ink"
          >
            PW
          </span>
          <span className="text-sm font-semibold tracking-tight sm:text-base">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCopyEmail}
            className="hidden min-h-[36px] items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle sm:inline-flex"
          >
            <Copy className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>Copy Email</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface text-ink transition-colors hover:border-border-strong hover:bg-surface-subtle md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-border bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-subtle"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-3 border-t border-border pt-3">
            <button
              type="button"
              onClick={() => {
                onCopyEmail();
                setMobileMenuOpen(false);
              }}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-hover"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Email ({PROFILE.email})</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
