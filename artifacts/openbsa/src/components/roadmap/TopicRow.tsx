import { Check } from 'lucide-react';
import type { RoadmapTopic } from '@/data/roadmap';
import { cn } from '@/lib/utils';

type TopicRowProps = {
  topic: RoadmapTopic;
  completed: boolean;
  onToggle: (topicId: string) => void;
};

export default function TopicRow({ topic, completed, onToggle }: TopicRowProps) {
  return (
    <label
      data-testid={`row-topic-${topic.id}`}
      className={cn(
        'group flex cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 transition-colors',
        completed
          ? 'border-primary/25 bg-primary/[0.055] text-foreground'
          : 'border-border/70 bg-background/45 text-muted-foreground hover:border-primary/30 hover:bg-secondary/35',
      )}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={() => onToggle(topic.id)}
        aria-label={`${completed ? 'Mark incomplete' : 'Mark complete'}: ${topic.title}`}
        data-testid={`checkbox-topic-${topic.id}`}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          'mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
          completed ? 'border-primary bg-primary text-primary-foreground' : 'border-input bg-card text-transparent group-hover:border-primary/50',
        )}
      >
        <Check size={13} strokeWidth={2.6} />
      </span>
      <span className={cn('text-sm leading-5', completed && 'text-foreground line-through decoration-primary/45')}>{topic.title}</span>
      <span className="sr-only">{completed ? 'Completed' : 'Not completed'}</span>
    </label>
  );
}