import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { EarlyImpactBand } from './components/EarlyImpactBand';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MetricsStrip } from './components/MetricsStrip';
import { ProjectCard } from './components/ProjectCard';
import { SkillsGrid } from './components/SkillsGrid';
import { Timeline } from './components/Timeline';
import { Toast } from './components/Toast';
import { TrackFilters } from './components/TrackFilters';
import { PROFILE } from './data/profile';
import { PROJECTS, TRACK_FILTERS, type Track, type TrackFilter } from './data/projects';
import { useProjectDeepLink } from './hooks/useProjectDeepLink';
import { useTheme } from './hooks/useTheme';
import { copyToClipboard } from './utils/clipboard';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeTrack, setActiveTrack] = useState<TrackFilter>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const validProjectIds = useMemo(
    () => new Set(PROJECTS.map((project) => project.id)),
    [],
  );

  const { activeProjectId, openProject, closeProject, getShareUrl } =
    useProjectDeepLink(validProjectIds);

  const trackCounts = useMemo(() => {
    const counts = {} as Record<TrackFilter, number>;
    for (const track of TRACK_FILTERS) {
      counts[track] =
        track === 'All'
          ? PROJECTS.length
          : PROJECTS.filter((project) => project.tracks.includes(track)).length;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeTrack === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.tracks.includes(activeTrack));
  }, [activeTrack]);

  const activeProject = useMemo(
    () => PROJECTS.find((project) => project.id === activeProjectId) ?? null,
    [activeProjectId],
  );

  // Use filtered projects for Prev/Next cycling if the open project is in the current filter;
  // otherwise cycle across all projects (e.g., if opened via direct URL deep link).
  const drawerProjects = useMemo(() => {
    if (!activeProject) return filteredProjects;
    const inFiltered = filteredProjects.some((item) => item.id === activeProject.id);
    return inFiltered ? filteredProjects : PROJECTS;
  }, [activeProject, filteredProjects]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3000);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const ok = await copyToClipboard(PROFILE.email);
    showToast(ok ? `Copied ${PROFILE.email}` : PROFILE.email);
  }, [showToast]);

  const handleCopyShareLink = useCallback(
    async (projectId: string) => {
      const shareUrl = getShareUrl(projectId);
      const ok = await copyToClipboard(shareUrl);
      showToast(ok ? 'Copied case-study link to clipboard' : shareUrl);
    },
    [getShareUrl, showToast],
  );

  const handleOpenProject = useCallback(
    (projectId: string, triggerElement: HTMLButtonElement) => {
      lastTriggerRef.current = triggerElement;
      openProject(projectId);
    },
    [openProject],
  );

  const handleCloseProject = useCallback(() => {
    const trigger = lastTriggerRef.current;
    closeProject();
    if (trigger && document.contains(trigger)) {
      trigger.focus();
    }
  }, [closeProject]);

  const handleSelectTrackFromHero = useCallback((track: Track) => {
    setActiveTrack(track);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onCopyEmail={handleCopyEmail}
      />

      <main id="main-content">
        <Hero
          onCopyEmail={handleCopyEmail}
          onSelectTrack={handleSelectTrackFromHero}
        />

        <MetricsStrip />

        <section id="work" className="bg-canvas py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Selected Work &amp; NDA-Safe Case Studies
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Projects across four engineering tracks
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Select any card to open the full case-study drawer, cycle with arrow keys, or
                copy a direct shareable link.
              </p>
            </div>

            <div className="mt-7">
              <TrackFilters
                activeTrack={activeTrack}
                counts={trackCounts}
                visibleCount={filteredProjects.length}
                totalCount={PROJECTS.length}
                onChange={setActiveTrack}
              />
            </div>

            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={handleOpenProject}
                />
              ))}
            </div>
          </div>
        </section>

        <EarlyImpactBand />
        <Timeline />
        <SkillsGrid />
      </main>

      <Footer onCopyEmail={handleCopyEmail} />

      <CaseStudyDrawer
        project={activeProject}
        projects={drawerProjects}
        onClose={handleCloseProject}
        onSelectProject={openProject}
        onCopyShareLink={handleCopyShareLink}
        toastMessage={activeProject ? toastMessage : null}
      />

      {!activeProject && <Toast message={toastMessage} />}
    </div>
  );
}
