import { useCallback, useEffect, useState } from 'react';
import type { CompletionState } from '@/lib/roadmap-progress';

const STORAGE_KEY = 'openbsa:roadmap-completions:v1';

const readCompletionState = (): CompletionState => {
  if (typeof window === 'undefined') return {};
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return Object.entries(parsed).reduce<CompletionState>((state, [key, value]) => {
      if (value === true) state[key] = true;
      return state;
    }, {});
  } catch {
    return {};
  }
};

export function useRoadmapProgress() {
  const [completion, setCompletion] = useState<CompletionState>(readCompletionState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completion));
    } catch {
      // Local persistence is an enhancement; the roadmap remains usable if storage is unavailable.
    }
  }, [completion]);

  const toggleTopic = useCallback((topicId: string) => {
    setCompletion((current) => {
      const next = { ...current };
      if (next[topicId]) {
        delete next[topicId];
      } else {
        next[topicId] = true;
      }
      return next;
    });
  }, []);

  return { completion, toggleTopic };
}