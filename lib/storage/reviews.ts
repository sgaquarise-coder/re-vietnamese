import { scheduleReview, type ReviewCard } from "@/lib/srs/sm2";

const key = "re-srs";
export function markPhraseMastered(id: string) {
  const cards: Record<string, ReviewCard> = JSON.parse(window.localStorage.getItem(key) || "{}");
  cards[id] = scheduleReview({ ...(cards[id] || {}), id, repetitions: cards[id]?.repetitions || 0, interval: cards[id]?.interval || 0, ease: cards[id]?.ease || 2.5, dueAt: cards[id]?.dueAt || new Date().toISOString() }, 5);
  window.localStorage.setItem(key, JSON.stringify(cards));
}
