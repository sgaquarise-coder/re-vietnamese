"use client";

import Link from "next/link";
import { Check, ChevronRight, CirclePlay, Flame, Heart, Headphones, Mic, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { getScenario } from "@/lib/data/scenarios";
import { getProfile, saveProfile } from "@/lib/storage/profile";
import { findCustomLesson } from "@/lib/storage/custom-lessons";
import { markPhraseMastered } from "@/lib/storage/reviews";
import type { LearnerProfile } from "@/types/profile";

const beats = ["Warm up your ear", "Learn 3 phrases", "Talk with Má", "Keep what stuck"];

export default function MissionPage() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [activeBeat, setActiveBeat] = useState(0);
  const [playingPhrase, setPlayingPhrase] = useState<number | null>(null);

  useEffect(() => setProfile(getProfile()), []);
  const mother = profile?.motherName?.trim() || "Má";
  const learner = profile?.learnerName?.trim() || "there";
  const isDone = Boolean(profile?.completedMission);
  const scenario = findCustomLesson(profile?.selectedScenarioId) || getScenario(profile?.selectedScenarioId);
  const mission = scenario.mission;

  function speak(text: string, index: number) {
    setPlayingPhrase(index);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "vi-VN";
      utterance.onend = () => setPlayingPhrase(null);
      window.speechSynthesis.speak(utterance);
    } else setTimeout(() => setPlayingPhrase(null), 700);
  }

  function markDone() {
    if (!profile) return;
    const today = new Date().toISOString().slice(0, 10); const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    const streakCount = profile.lastActiveDate === today ? profile.streakCount || 1 : profile.lastActiveDate === yesterday ? (profile.streakCount || 0) + 1 : 1;
    const updated = { ...profile, completedMission: true, lastActiveDate: today, streakCount };
    mission.phrases.forEach((phrase, index) => markPhraseMastered(`${mission.id}-${index}`));
    saveProfile(updated);
    setProfile(updated);
    setActiveBeat(3);
  }

  return (
    <main className="page-shell min-h-screen">
      <header className="flex items-center justify-between py-2"><Brand /><Link href="/scenarios" className="text-sm font-bold text-[var(--muted)]">All scenarios</Link></header>
      <div className="mt-10 grid gap-7 lg:grid-cols-[245px_1fr]">
        <aside className="paper h-fit rounded-3xl p-5 lg:sticky lg:top-5">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--coral)]">Today · 5 min</p>
          <h1 className="serif mt-2 text-2xl font-bold">{mission.title.replace("Má", mother)}</h1>
          <div className="mt-7 space-y-1">{beats.map((beat, index) => <button key={beat} onClick={() => setActiveBeat(index)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold ${activeBeat === index ? "bg-[var(--jade)] text-[var(--leaf)]" : "text-[var(--muted)]"}`}><span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${index < activeBeat || isDone ? "bg-[var(--leaf)] text-white" : activeBeat === index ? "border-2 border-[var(--leaf)]" : "border border-[#c9d5cf]"}`}>{index < activeBeat || isDone ? <Check size={14} /> : index + 1}</span>{beat}</button>)}</div>
          <div className="mt-8 rounded-2xl bg-[#fbf2dc] p-4"><p className="flex items-center gap-2 text-sm font-bold text-[#8c6419]"><Flame size={17} fill="currentColor" /> Your first streak starts today</p><p className="mt-1 text-xs leading-5 text-[#8c6419]">One small conversation is enough.</p></div>
        </aside>

        <section className="space-y-6">
          {activeBeat === 0 && <div className="paper rounded-[2rem] p-7 sm:p-10"><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">1 · Tone warm-up</p><h2 className="serif mt-3 text-4xl font-bold">Hear the feeling before the words.</h2><p className="mt-3 max-w-xl leading-7 text-[var(--muted)]">In Southern Vietnamese, “Má” is a warm call to Mum. Listen first, then say it back without rushing.</p><div className="mt-8 grid max-w-xl gap-4 rounded-3xl bg-[#f5f0e6] p-6 sm:grid-cols-[1fr_auto]"><div><p className="serif text-5xl font-bold">Má</p><p className="mt-2 text-[var(--muted)]">rising tone · mother</p></div><button onClick={() => speak("Má", 99)} className="grid h-14 w-14 place-items-center rounded-full bg-[var(--leaf)] text-white" aria-label="Play Má"><Volume2 size={23} /></button></div><button onClick={() => setActiveBeat(1)} className="button-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold">I’m ready <ChevronRight size={18} /></button></div>}
          {activeBeat === 1 && <div className="paper rounded-[2rem] p-7 sm:p-10"><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">2 · Your family lines</p><h2 className="serif mt-3 text-4xl font-bold">{mission.title}</h2><div className="mt-8 space-y-3">{mission.phrases.map((phrase, index) => <article key={phrase.vietnamese} className="rounded-2xl border border-[#e9e3d7] p-5"><div className="flex items-start justify-between gap-4"><div><p className="serif text-2xl font-bold">{phrase.vietnamese.replace("Má", mother)}</p><p className="mt-1 text-sm italic text-[var(--muted)]">{phrase.pronunciation}</p></div><button onClick={() => speak(phrase.vietnamese.replace("Má", mother), index)} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${playingPhrase === index ? "bg-[var(--jade)] text-[var(--leaf)]" : "bg-[#f5f0e6]"}`}><Volume2 size={18} /></button></div><p className="mt-4 text-sm font-semibold">{phrase.meaning}</p><p className="mt-2 text-sm leading-5 text-[var(--leaf)]">{phrase.naturalNote}</p><p className="mt-1 text-sm text-[var(--muted)]">{phrase.note}</p></article>)}</div><button onClick={() => setActiveBeat(2)} className="button-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold">Practice with family <Mic size={18} /></button></div>}
          {activeBeat === 2 && <div className="paper overflow-hidden rounded-[2rem]"><div className="bg-[var(--leaf)] p-7 text-white sm:p-10"><p className="text-sm font-bold uppercase tracking-[.14em] text-[#c9ebd8]">3 · The real practice</p><h2 className="serif mt-3 text-4xl font-bold">Your family is waiting.</h2><p className="mt-3 max-w-xl leading-7 text-[#e3f3e9]">Practise {mission.title.toLowerCase()} in gentle Southern Vietnamese. The free mode is always there when you want a no-pressure retry.</p><Link href="/roleplay" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-[var(--leaf)] no-underline"><CirclePlay size={19} /> Start live role-play</Link></div><div className="p-7 sm:p-10"><div className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--coral)] text-white"><Heart size={19} fill="currentColor" /></span><p className="leading-7 text-[var(--muted)]">There’s no pass or fail. Your only job is to say hello, let your family understand you, and try one more sentence.</p></div></div></div>}
          {activeBeat === 3 && <div className="paper rounded-[2rem] p-7 sm:p-10"><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">4 · Keep what stuck</p><h2 className="serif mt-3 text-4xl font-bold">You showed up for the table.</h2><p className="mt-3 max-w-xl leading-7 text-[var(--muted)]">Those three phrases are now in your phrasebook. Rể will bring them back just before you forget.</p><div className="mt-8 rounded-3xl bg-[var(--jade)] p-6"><p className="flex items-center gap-2 text-lg font-bold text-[var(--leaf)]"><Heart size={20} fill="currentColor" /> Relationship meter</p><div className="mt-4 h-3 overflow-hidden rounded-full bg-white"><div className="h-full w-[34%] rounded-full bg-[var(--leaf)]" /></div><p className="mt-3 font-bold text-[var(--leaf)]">Stranger → Warming up</p></div>{!isDone ? <button onClick={markDone} className="button-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold">Complete today’s mission <Check size={18} /></button> : <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#fbf2dc] px-5 py-3 font-bold text-[#8c6419]"><Flame size={18} fill="currentColor" /> {profile?.streakCount || 1}-day streak, {learner}.</p>}</div>}
        </section>
      </div>
    </main>
  );
}
