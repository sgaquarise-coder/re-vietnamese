import { scheduleReview, type ReviewCard } from "@/lib/srs/sm2";

const key = "re-srs";
export const reviewStoreKey = key;
export function getReviewCards(): Record<string, ReviewCard> { if (typeof window === "undefined") return {}; try { return JSON.parse(window.localStorage.getItem(key) || "{}"); } catch { return {}; } }
export function saveReviewCard(card: ReviewCard) { const cards = getReviewCards(); cards[card.id] = card; window.localStorage.setItem(key, JSON.stringify(cards)); }
export function markPhraseMastered(id: string) {
  const cards = getReviewCards();
  cards[id] = scheduleReview({ ...(cards[id] || {}), id, repetitions: cards[id]?.repetitions || 0, interval: cards[id]?.interval || 0, ease: cards[id]?.ease || 2.5, dueAt: cards[id]?.dueAt || new Date().toISOString() }, 5);
  window.localStorage.setItem(key, JSON.stringify(cards));
}
