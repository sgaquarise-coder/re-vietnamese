"use client";

import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { scenarios } from "@/lib/data/scenarios";
import type { Scenario, ScenarioCategory } from "@/lib/data/scenarios";
import { getProfile, saveProfile } from "@/lib/storage/profile";
import { getCustomLessons } from "@/lib/storage/custom-lessons";
import type { LearnerProfile } from "@/types/profile";

export default function ScenariosPage() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [customLessons, setCustomLessons] = useState<Scenario[]>([]);
  const categories: ScenarioCategory[] = ["First impressions", "Daily life & warmth", "Celebrations & rituals", "Milestones & the relationship", "Food & hospitality", "Heart-to-hearts & hard moments"];
  useEffect(() => { setProfile(getProfile()); setCustomLessons(getCustomLessons()); }, []);
  function choose(id: string) { if (!profile) return; const updated = { ...profile, selectedScenarioId: id, completedMission: false }; saveProfile(updated); setProfile(updated); }
  const cards = (items: Scenario[]) => <div className="mt-6 grid gap-4 sm:grid-cols-2">{items.map((scenario) => { const selected = profile?.selectedScenarioId === scenario.mission.id; return <button key={scenario.mission.id} onClick={() => choose(scenario.mission.id)} className={`paper rounded-3xl p-6 text-left ${selected ? "ring-2 ring-[var(--leaf)]" : "hover:border-[#a9cdbb]"}`}><div className="flex items-start justify-between gap-4"><div><p className="serif text-2xl font-bold">{scenario.mission.title}</p><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{scenario.mission.scene}</p></div>{selected ? <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--leaf)] text-white"><Check size={16} /></span> : <ChevronRight className="shrink-0 text-[var(--muted)]" />}</div><p className="mt-4 text-xs font-bold uppercase tracking-[.12em] text-[var(--coral)]">{scenario.mission.phrases.length} phrases · {scenario.mission.duration}</p></button>; })}</div>;
  return <main className="page-shell min-h-screen"><header className="flex items-center justify-between py-2"><Brand /><nav className="flex gap-3 text-sm font-bold text-[var(--muted)]"><Link href="/custom">Make your own</Link><Link href="/mission">Today’s mission</Link></nav></header><section className="mx-auto mt-10 max-w-4xl"><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">Your family journey</p><h1 className="serif mt-3 text-4xl font-bold sm:text-5xl">Choose a moment to practise.</h1><p className="mt-3 max-w-2xl leading-7 text-[var(--muted)]">Each one is a five-minute, Southern Vietnamese family conversation. Start with Tết, then rehearse the next moment you actually care about.</p>{customLessons.length > 0 && <><h2 className="serif mt-9 text-3xl font-bold">Your custom lessons</h2>{cards(customLessons)}</>}{categories.map((category) => { const categoryScenarios = scenarios.filter((scenario) => scenario.category === category); return <section key={category} className="mt-12"><h2 className="serif text-3xl font-bold">{category}</h2><p className="mt-1 text-sm text-[var(--muted)]">{categoryScenarios.length} moments to rehearse</p>{cards(categoryScenarios)}</section>; })}{profile && <Link href="/mission" className="button-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold no-underline">Practise selected scenario <ChevronRight size={18} /></Link>}</section></main>;
}
