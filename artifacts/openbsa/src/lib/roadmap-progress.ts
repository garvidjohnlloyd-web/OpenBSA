import type { RoadmapSubject, RoadmapTrack } from '@/data/roadmap';

export type CompletionState = Record<string, boolean>;

export const completedTopics = (subject: RoadmapSubject, completion: CompletionState) =>
  subject.topics.reduce((count, item) => count + (completion[item.id] ? 1 : 0), 0);

export const progressPercent = (completed: number, total: number) =>
  total === 0 ? 0 : Math.round((completed / total) * 100);

export const subjectProgress = (subject: RoadmapSubject, completion: CompletionState) =>
  progressPercent(completedTopics(subject, completion), subject.topics.length);

export const trackTopicTotals = (track: RoadmapTrack, completion: CompletionState) =>
  track.subjects.reduce(
    (totals, subject) => ({
      completed: totals.completed + completedTopics(subject, completion),
      total: totals.total + subject.topics.length,
    }),
    { completed: 0, total: 0 },
  );

export const trackProgress = (track: RoadmapTrack, completion: CompletionState) => {
  const totals = trackTopicTotals(track, completion);
  return progressPercent(totals.completed, totals.total);
};

export const roadmapTopicTotals = (tracks: RoadmapTrack[], completion: CompletionState) =>
  tracks.reduce(
    (totals, track) => {
      const trackTotals = trackTopicTotals(track, completion);
      return {
        completed: totals.completed + trackTotals.completed,
        total: totals.total + trackTotals.total,
      };
    },
    { completed: 0, total: 0 },
  );

export const roadmapProgress = (tracks: RoadmapTrack[], completion: CompletionState) => {
  const totals = roadmapTopicTotals(tracks, completion);
  return progressPercent(totals.completed, totals.total);
};

export const subjectStatus = (subject: RoadmapSubject, completion: CompletionState) => {
  const progress = subjectProgress(subject, completion);
  if (progress === 100) return 'Completed' as const;
  if (progress > 0) return 'In Progress' as const;
  return 'Not Started' as const;
};