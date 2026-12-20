import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from '../src/App';
import { SKILL_DOMAINS, VERIFIED_METRICS } from '../src/data/profile';
import { PROJECTS } from '../src/data/projects';

const VERIFIED_STACK_ALLOWLIST = new Set(SKILL_DOMAINS.flatMap((group) => group.skills));

describe('Perren Wright Developer Portfolio', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
    window.localStorage.clear();
    document.documentElement.classList.remove('dark');
    if (!document.querySelector('meta[name="color-scheme"]')) {
      const meta = document.createElement('meta');
      meta.name = 'color-scheme';
      meta.content = 'light dark';
      document.head.appendChild(meta);
    }
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('enforces zero fabrication, no phone numbers, strict stack allowlist, and NDA-safe JPMC badges', () => {
    const { container } = render(<App />);
    const fullText = container.textContent ?? '';

    // Zero phone number patterns anywhere in rendered DOM
    expect(fullText).not.toMatch(/(\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}/);
    expect(fullText.toLowerCase()).not.toContain('tel:');

    // Zero unverified stack terms outside Section 4.6 allowlist
    const forbiddenStackTerms = [
      'GraphQL',
      'PostgreSQL',
      'MongoDB',
      'Next.js',
      'LangChain',
      'Datadog',
      'Prometheus',
      'Terraform',
      'Rust',
      'Vue',
    ];
    for (const term of forbiddenStackTerms) {
      expect(fullText).not.toContain(term);
    }

    // Every project stack item must come strictly from the verified allowlist
    for (const project of PROJECTS) {
      for (const tech of project.stack) {
        expect(VERIFIED_STACK_ALLOWLIST.has(tech)).toBe(true);
      }
    }

    // All JPMorganChase enterprise case studies must carry NDA-Safe Case Study badge
    const jpmcEnterpriseProjects = PROJECTS.filter((p) => p.org === 'JPMorganChase');
    expect(jpmcEnterpriseProjects).toHaveLength(5);
    for (const project of jpmcEnterpriseProjects) {
      expect(project.kind).toBe('NDA-Safe Case Study');
      expect(project.isPublic).toBe(false);
    }

    // All 8 verified metrics are rendered in the metrics strip
    const metricsRegion = screen.getByRole('region', { name: /verified career metrics/i });
    for (const metric of VERIFIED_METRICS) {
      expect(within(metricsRegion).getByText(metric.value)).toBeInTheDocument();
      expect(within(metricsRegion).getByText(metric.label)).toBeInTheDocument();
    }
  });

  it('filters projects accurately across all 5 track pills and updates live counts', async () => {
    const user = userEvent.setup();
    render(<App />);

    const tablist = screen.getByRole('tablist', { name: /filter projects by track/i });
    const expectedCounts: Array<[string, number]> = [
      ['All', 12],
      ['Frontend & Full-Stack', 5],
      ['FDE & Solutions', 5],
      ['Product & Analytics', 5],
      ['AI & Data', 5],
    ];

    for (const [trackName, expectedCount] of expectedCounts) {
      const tab = within(tablist).getByRole('tab', {
        name: new RegExp(`^${trackName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i'),
      });
      await user.click(tab);

      expect(tab).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText(`Showing ${expectedCount} of 12`)).toBeInTheDocument();

      const cards = document.querySelectorAll('[data-project-card]');
      expect(cards).toHaveLength(expectedCount);
    }
  });

  it('opens drawer with URL deep link, supports ArrowRight/ArrowLeft cycling, and closes on Escape with focus restoration', async () => {
    const user = userEvent.setup();
    render(<App />);

    const seshifyCard = document.querySelector<HTMLButtonElement>('[data-project-card="seshify"]');
    expect(seshifyCard).not.toBeNull();

    await user.click(seshifyCard!);

    expect(window.location.search).toBe('?project=seshify');
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByRole('heading', { name: /Seshify/i })).toBeInTheDocument();

    // ArrowRight moves to project #2 (multi-agent-pipelines)
    await user.keyboard('{ArrowRight}');
    expect(window.location.search).toBe('?project=multi-agent-pipelines');
    expect(within(dialog).getByRole('heading', { name: /Multi-Agent AI/i })).toBeInTheDocument();

    // ArrowLeft returns to project #1 (seshify)
    await user.keyboard('{ArrowLeft}');
    expect(window.location.search).toBe('?project=seshify');
    expect(within(dialog).getByRole('heading', { name: /Seshify/i })).toBeInTheDocument();

    // Escape closes drawer, clears ?project=, and restores focus to triggering card
    await user.keyboard('{Escape}');
    expect(window.location.search).toBe('');
    expect(document.activeElement).toBe(seshifyCard);
  });

  it('automatically opens the drawer when loaded with a valid ?project=<id> deep link', () => {
    window.history.replaceState(null, '', '/?project=entity-mappings');
    render(<App />);

    const dialog = screen.getByRole('dialog');
    expect(
      within(dialog).getByRole('heading', { name: /100\+ Complex Entity Mappings Platform/i }),
    ).toBeInTheDocument();
    expect(within(dialog).getByText('NDA-Safe Case Study')).toBeInTheDocument();
  });

  it('toggles light/dark theme and copies email with accessible toast', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    render(<App />);

    const themeButton = screen.getByRole('button', { name: /switch to dark theme/i });
    await user.click(themeButton);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(window.localStorage.getItem('color-scheme')).toBe('dark');

    const copyEmailBtn = screen.getByRole('button', { name: /copy email/i });
    await user.click(copyEmailBtn);
    expect(writeText).toHaveBeenCalledWith('perrenwright@outlook.com');
    expect(screen.getByRole('status')).toHaveTextContent(/perrenwright@outlook\.com/i);
  });

  it('has zero nested interactive controls and accessible names on all buttons and links', () => {
    const { container } = render(<App />);

    const interactiveElements = container.querySelectorAll('button, a[href]');
    expect(interactiveElements.length).toBeGreaterThan(0);

    for (const el of interactiveElements) {
      // Zero nested interactive controls
      expect(el.querySelector('button, a[href]')).toBeNull();

      // Accessible name check (either aria-label, aria-labelledby, or visible text)
      const ariaLabel = el.getAttribute('aria-label')?.trim();
      const ariaLabelledBy = el.getAttribute('aria-labelledby')?.trim();
      const textContent = el.textContent?.trim();
      expect(Boolean(ariaLabel || ariaLabelledBy || textContent)).toBe(true);
    }
  });
});
