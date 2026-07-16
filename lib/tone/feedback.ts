export type ToneFeedback = { score: number; title: string; detail: string; hint: string };

const folded = (value: string) => value.toLocaleLowerCase("vi-VN").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
const cleaned = (value: string) => value.toLocaleLowerCase("vi-VN").replace(/[^\p{L}\p{N} ]/gu, "").replace(/\s+/g, " ").trim();

export function scoreToneAttempt(transcript: string, target: string, hints: string[]): ToneFeedback {
  if (!transcript.trim()) return { score: 0, title: "No words caught yet", detail: "That happens with browser recognition.", hint: "Tap the phrase to keep the conversation moving." };
  if (cleaned(transcript) === cleaned(target)) return { score: 100, title: "Má understood you", detail: "Words and tone marks landed beautifully.", hint: "Keep that calm pace." };
  if (folded(transcript) === folded(target)) return { score: 76, title: "The words are there", detail: "Your phrase matches, but the transcript missed one or more tone marks.", hint: hints[0] };
  const targetWords = folded(target).split(" "); const heardWords = folded(transcript).split(" ");
  const overlap = targetWords.filter((word) => heardWords.includes(word)).length;
  return { score: Math.max(28, Math.round((overlap / targetWords.length) * 70)), title: "A brave first attempt", detail: `Má heard: “${transcript}”`, hint: hints[overlap ? 0 : 1] || "Tap the phrase, hear it again, then try slowly." };
}
