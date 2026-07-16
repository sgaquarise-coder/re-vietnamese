import { scenarios, type Phrase } from "@/lib/data/scenarios";

export type ResolvedPhrase = Phrase & { id: string; scenarioTitle: string };
export function resolvePhrase(id: string): ResolvedPhrase | null {
  for (const scenario of scenarios) { const prefix = `${scenario.mission.id}-`; if (id.startsWith(prefix)) { const phrase = scenario.mission.phrases[Number(id.slice(prefix.length))]; return phrase ? { ...phrase, id, scenarioTitle: scenario.mission.title } : null; } }
  return null;
}
export const allPhrases = scenarios.flatMap((scenario) => scenario.mission.phrases.map((phrase, index) => ({ ...phrase, id: `${scenario.mission.id}-${index}`, scenarioTitle: scenario.mission.title })));
