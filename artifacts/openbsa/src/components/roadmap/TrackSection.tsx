import { CheckCircle2, ChevronDown, CircleDot, Layers3 } from 'lucide-react';
import { useState } from 'react';
import type { RoadmapTrack } from '@/data/roadmap';
import type { CompletionState } from '@/lib/roadmap-progress';
import { trackProgress, trackTopicTotals } from '@/lib/roadmap-progress';
import { cn } from '@/lib/utils';
import SubjectCard from '@/components/roadmap/SubjectCard';

type TrackSectionProps = {
  track: RoadmapTrack;
  completion: CompletionState;
  onToggleTopic: (topicId: string) => void;
  initialOpen?: boolean;
  accentClassName: string;
};

export default function TrackSection({ track, completion, onToggleTopic, initialOpen = false, accentClassName }: TrackSectionProps) {
  const [open, setOpen] = useState(initialOpen);
  const progress = trackProgress(track, completion);
  const totals = trackTopicTotals(track, completion);
  const allComplete = progress === 100;

  return (
    <section data-testid={`section-track-${track.id}`} className={cn('overflow-hidden rounded-3xl border border-border bg-card/70', accentClassName)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={`track-content-${track.id}`}
        data-testid={`button-toggle-track-${track.id}`}
        className="group flex w-full items-start gap-4 p-5 text-left transition-colors hover:bg-secondary/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring md:items-center md:p-6"
      >
        <span className={cn('mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-primary md:mt-0', allComplete && 'bg-primary text-primary-foreground')}>
          {allComplete ? <CheckCircle2 size={19} /> : <Layers3 size={19} strokeWidth={1.8} />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-serif text-xl font-semibold tracking-[-.025em]">{track.title}</span>
            <span data-testid={`text-track-subject-count-${track.id}`} className="font-mono text-[9px] uppercase tracking-[.13em] text-muted-foreground">
              {track.subjects.length} subjects
            </span>
          </span>
          <span className="mt-1 block max-w-2xl text-xs leading-5 text-muted-foreground">{track.description}</span>
          <span className="mt-3 flex max-w-xl items-center gap-3">
            <span
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-label={`${track.title} progress`}
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span className="block h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </span>
            <span data-testid={`text-track-progress-${track.id}`} className="w-9 text-right font-mono text-[10px] font-bold text-foreground">
              {progress}%
            </span>
          </span>
        </span>
        <span className="mt-1 flex shrink-0 items-center gap-3 md:mt-0">
          <span className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:flex">
            <CircleDot size={14} className="text-primary" />
            {totals.completed}/{totals.total}
          </span>
          <ChevronDown size={19} className={cn('text-muted-foreground transition-transform', open && 'rotate-180 text-primary')} />
        </span>
      </button>

      {open && (
        <div id={`track-content-${track.id}`} className="border-t border-border/70 bg-background/35 p-4 md:p-5">
          <div className="grid gap-4 xl:grid-cols-2">
            {track.subjects.map((subject) => (
              <SubjectCard key={subject.id} subject={subject} completion={completion} onToggleTopic={onToggleTopic} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}