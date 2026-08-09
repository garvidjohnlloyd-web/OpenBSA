import { ArrowUpRight, BookOpenCheck, Info } from 'lucide-react';
import { roadmapTracks } from '@/data/roadmap';
import PageHeader from '@/components/PageHeader';
import TrackSection from '@/components/roadmap/TrackSection';
import { useRoadmapProgress } from '@/hooks/use-roadmap-progress';
import { roadmapProgress, roadmapTopicTotals } from '@/lib/roadmap-progress';

export default function Roadmap() {
  const { completion, toggleTopic } = useRoadmapProgress();
  const overallProgress = roadmapProgress(roadmapTracks, completion);
  const totals = roadmapTopicTotals(roadmapTracks, completion);
  const subjectCount = roadmapTracks.reduce((count, track) => count + track.subjects.length, 0);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="The long view"
        title="BSA Learning Roadmap"
        description="A customizable accounting learning roadmap designed to complement your BSA program and develop practical career-ready skills."
      />

      <section className="animate-rise animate-rise-delay-1 overflow-hidden rounded-3xl border border-border bg-card shadow-[0_16px_40px_hsl(var(--foreground)/.05)]" data-testid="card-overall-progress">
        <div className="openbsa-grid grid gap-6 p-5 md:grid-cols-[1fr_auto] md:items-center md:p-7">
          <div>
            <div className="flex items-center gap-2 text-primary">
              <BookOpenCheck size={18} />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em]">Your learning map</p>
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-2">
              <p data-testid="text-overall-progress" className="font-serif text-5xl font-semibold leading-none tracking-[-.06em]">
                {overallProgress}%
              </p>
              <p className="mb-1 max-w-md text-sm leading-5 text-muted-foreground">
                {totals.completed} of {totals.total} topics completed across {subjectCount} subjects
              </p>
            </div>
            <div
              className="mt-5 h-2 max-w-2xl overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-label="Overall roadmap progress"
              aria-valuenow={overallProgress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${overallProgress}%` }} />
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-background/65 px-4 py-3 text-xs text-muted-foreground md:max-w-[260px]">
            <Info size={17} className="shrink-0 text-accent-foreground" />
            <p>This is a flexible accounting learning framework, not an official curriculum for every Philippine university.</p>
          </div>
        </div>
      </section>

      <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[.18em] text-primary">Five tracks</p>
          <p className="mt-1 text-sm text-muted-foreground">Open a track, then work through its topic checklist at your own pace.</p>
        </div>
        <ArrowUpRight size={18} className="hidden text-muted-foreground sm:block" />
      </div>

      <div className="space-y-4">
        {roadmapTracks.map((track, index) => (
          <TrackSection
            key={track.id}
            track={track}
            completion={completion}
            onToggleTopic={toggleTopic}
            initialOpen={index === 0}
            accentClassName={['border-l-4 border-l-primary', 'border-l-4 border-l-accent', 'border-l-4 border-l-chart-3', 'border-l-4 border-l-chart-4', 'border-l-4 border-l-chart-5'][index]}
          />
        ))}
      </div>
    </div>
  );
}