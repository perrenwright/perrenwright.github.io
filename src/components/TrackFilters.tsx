import type { KeyboardEvent } from 'react';
import { TRACK_FILTERS, type TrackFilter } from '../data/projects';

interface TrackFiltersProps {
  activeTrack: TrackFilter;
  counts: Record<TrackFilter, number>;
  visibleCount: number;
  totalCount: number;
  onChange: (track: TrackFilter) => void;
}

export function TrackFilters({
  activeTrack,
  counts,
  visibleCount,
  totalCount,
  onChange,
}: TrackFiltersProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % TRACK_FILTERS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + TRACK_FILTERS.length) % TRACK_FILTERS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = TRACK_FILTERS.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextTrack = TRACK_FILTERS[nextIndex];
      onChange(nextTrack);
      const nextButton = document.getElementById(`track-tab-${nextIndex}`);
      nextButton?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="tablist"
        aria-label="Filter projects by track"
        className="flex flex-wrap gap-2"
      >
        {TRACK_FILTERS.map((track, index) => {
          const isSelected = activeTrack === track;
          return (
            <button
              key={track}
              id={`track-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onChange(track)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'border-accent bg-accent text-accent-ink'
                  : 'border-border bg-surface text-ink hover:border-border-strong hover:bg-surface-subtle'
              }`}
            >
              <span>{track}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-xs tabular-nums ${
                  isSelected
                    ? 'bg-accent-ink/15 text-accent-ink'
                    : 'bg-surface-subtle text-ink-muted'
                }`}
              >
                {counts[track]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="font-mono text-xs text-ink-muted" aria-live="polite">
        Showing {visibleCount} of {totalCount}
      </p>
    </div>
  );
}
