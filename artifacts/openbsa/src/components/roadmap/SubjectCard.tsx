import { CheckCircle2, ChevronDown, Circle, Clock3, ListChecks } from 'lucide-react';
import { useState } from 'react';
import type { RoadmapSubject } from '@/data/roadmap';
import type { CompletionState } from '@/lib/roadmap-progress';
import { completedTopics, subjectProgress, subjectStatus } from '@/lib/roadmap-progress';
import { cn } from '@/lib/utils';
import TopicRow from '@/components/roadmap/TopicRow';

type SubjectCardProps = {
  subject: RoadmapSubject;
  completion: CompletionState;
  onToggleTopic: (topicId: string) => void;
};

const statusDetails = {
  'Not Started': { icon: Circle, className: 'text-muted-foreground', label: 'Not Started' },
  'In Progress': { icon: Clock3, className: 'text-accent-foreground', label: 'In Progress' },
  Completed: { icon: CheckCircle2, className: 'text-primary', label: 'Completed' },
} as const;

export default function SubjectCard({ subject, completion, onToggleTopic }: SubjectCardProps) {
  const [open, setOpen] = useState(false);
  const progress = subjectProgress(subject, completion);
  const completed = completedTopics(subject, completion);
  const status = subjectStatus(subject, completion);
  const StatusIcon = statusDetails[status].icon;

  return (
    <article
      data-testid={`card-subject-${subject.id}`}
      className={cn(
        'overflow-hidden rounded-2xl border bg-card transition-shadow',
        open ? 'border-primary/30 shadow-[0_12px_32px_hsl(var(--foreground)/.06)]' : 'border-border hover:border-primary/25',
      )}
    >
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="mb-2 font-mono text-[9px] uppercase tracking-[.15em] text-primary">Subject</p>
            <h3 className="font-serif text-xl font-semibold leading-tight tracking-[-.025em]">{subject.title}</h3>
          </div>
          <div
            data-testid={`status-subject-${subject.id}`}
            className={cn('flex shrink-0 items-center gap-1.5 font-mono text-[9px] font-bold uppercase tracking-[.1em]', statusDetails[status].className)}
          >
            <StatusIcon size={14} strokeWidth={2} />
            <span className="hidden sm:inline">{statusDetails[status].label}</span>
          </div>
        </div>
        <p className="mt-3 min-h-[48px] text-sm leading-6 text-muted-foreground">{subject.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3 text-xs">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <ListChecks size={14} />
            <span data-testid={`text-topic-count-${subject.id}`}>{subject.topics.length} topics</span>
          </span>
          <span data-testid={`text-subject-progress-${subject.id}`} className="font-mono font-bold text-foreground">
            {progress}%
          </span>
        </div>
        <div
          className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary"
          role="progressbar"
          aria-label={`${subject.title} progress`}
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls={`topics-${subject.id}`}
          data-testid={`button-view-subject-${subject.id}`}
          className="mt-5 flex w-full items-center justify-between rounded-xl border border-border bg-background/55 px-3.5 py-2.5 text-left text-sm font-semibold transition-colors hover:border-primary/35 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>{open ? 'Hide Topics' : 'View Subject'}</span>
          <ChevronDown size={16} className={cn('text-muted-foreground transition-transform', open && 'rotate-180 text-primary')} />
        </button>
      </div>

      {open && (
        <div id={`topics-${subject.id}`} className="border-t border-border/70 bg-secondary/20 px-5 pb-5 pt-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-mono text-[9px] font-bold uppercase tracking-[.16em] text-muted-foreground">Topic checklist</p>
            <p className="text-xs text-muted-foreground">
              {completed} of {subject.topics.length} complete
            </p>
          </div>
          <div className="space-y-2">
            {subject.topics.map((topic) => (
              <TopicRow key={topic.id} topic={topic} completed={Boolean(completion[topic.id])} onToggle={onToggleTopic} />
            ))}
          </div>
        </div>
      )}
    </article>
  );
}