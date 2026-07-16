export type ReviewCard = { id: string; repetitions: number; interval: number; ease: number; dueAt: string };

export function scheduleReview(card: ReviewCard | undefined, quality: 0 | 1 | 2 | 3 | 4 | 5, now = new Date()): ReviewCard {
  const previous = card || { id: "", repetitions: 0, interval: 0, ease: 2.5, dueAt: now.toISOString() };
  const failed = quality < 3;
  const repetitions = failed ? 0 : previous.repetitions + 1;
  const interval = failed ? 1 : repetitions === 1 ? 1 : repetitions === 2 ? 6 : Math.max(1, Math.round(previous.interval * previous.ease));
  const ease = Math.max(1.3, previous.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  const due = new Date(now); due.setDate(due.getDate() + interval);
  return { ...previous, repetitions, interval, ease, dueAt: due.toISOString() };
}
