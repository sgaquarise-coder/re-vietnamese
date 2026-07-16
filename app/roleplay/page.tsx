"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, Check, Mic, PhoneOff, Radio, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";
import { getScenario } from "@/lib/data/scenarios";
import { getProfile } from "@/lib/storage/profile";
import { findCustomLesson } from "@/lib/storage/custom-lessons";
import { scoreToneAttempt, type ToneFeedback } from "@/lib/tone/feedback";
import { FreeBrowserVoiceProvider } from "@/lib/voice/free-browser-provider";
import { RealtimeVoiceProvider } from "@/lib/voice/realtime-provider";
import type { VoiceMode, VoiceProvider } from "@/lib/voice/types";
import type { LearnerProfile } from "@/types/profile";

type Status = "ready" | "listening" | "live";
type ChatLine = { vietnamese: string; english: string };
const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds));

export default function RoleplayPage() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [mode, setMode] = useState<VoiceMode>("free");
  const [status, setStatus] = useState<Status>("ready");
  const [turn, setTurn] = useState(0);
  const [error, setError] = useState("");
  const [transcript, setTranscript] = useState("");
  const [feedback, setFeedback] = useState<ToneFeedback | null>(null);
  const [conversation, setConversation] = useState<ChatLine[]>([]);
  const [awaitingChoice, setAwaitingChoice] = useState(false);
  const provider = useRef<VoiceProvider | null>(null);
  const handleAttemptRef = useRef<(text: string) => void>(() => undefined);

  useEffect(() => { setProfile(getProfile()); return () => provider.current?.stop(); }, []);
  const mother = profile?.motherName?.trim() || "Má";
  const learner = profile?.learnerName?.trim() || "";
  const scenario = findCustomLesson(profile?.selectedScenarioId) || getScenario(profile?.selectedScenarioId);
  const speaker = scenario.speaker || { name: "Má", avatar: "M" };
  const dialogue = scenario.dialogue[turn];
  const target = dialogue?.prompt.replace("Má", mother) || "";
  const phrase = scenario.mission.phrases[turn];
  const complete = turn >= scenario.dialogue.length;

  function makeProvider(selected: VoiceMode) {
    const callbacks = { onStatus: setStatus, onError: setError, onTranscript: (text: string) => handleAttemptRef.current(text), onReply: () => undefined };
    return selected === "free" ? new FreeBrowserVoiceProvider(callbacks) : new RealtimeVoiceProvider(callbacks, speaker.name, learner);
  }

  async function start() {
    provider.current?.stop();
    setError(""); setTranscript(""); setFeedback(null); setTurn(0);
    setAwaitingChoice(false);
    setConversation([{ vietnamese: scenario.greeting.vietnamese.replaceAll("Má", mother), english: scenario.greeting.english.replaceAll("Má", mother) }]);
    const next = makeProvider(mode); provider.current = next;
    if (!next.isSupported) { setError("This browser can’t use that voice mode. The tap-the-phrase buttons still make the demo path work."); return; }
    await next.start();
    if (mode === "free") void next.speak(scenario.greeting.vietnamese.replaceAll("Má", mother));
  }

  function handleAttempt(text: string) {
    setTranscript(text);
    if (mode === "realtime" || !phrase) return;
    const result = scoreToneAttempt(text, target, phrase.commonMistakes);
    setFeedback(result);
    if (result.score >= 70) void replyAndAdvance();
  }
  handleAttemptRef.current = handleAttempt;

  async function replyAndAdvance() {
    if (!dialogue || mode !== "free") return;
    setConversation((lines) => [...lines, { vietnamese: dialogue.reply.replaceAll("Má", mother), english: dialogue.replyEn }]);
    const spoken = provider.current?.speak(`${dialogue.reply.replaceAll("Má", mother)} ${dialogue.correction}`) || Promise.resolve();
    // Audio must never block the controls, even if a browser playback callback hangs.
    await Promise.race([wait(900), Promise.race([spoken, wait(6000)])]);
    setAwaitingChoice(true);
  }

  function tapPhrase() {
    if (!phrase) return;
    const spoken = phrase.vietnamese.replaceAll("Má", mother);
    setTranscript(spoken);
    setFeedback({ score: 100, title: "Phrase delivered", detail: "You used the safety net — Má still heard your intention.", hint: "Now listen once, then say it in your own voice." });
    if (mode === "free") void replyAndAdvance();
  }

  function retry() { setFeedback(null); setTranscript(""); setAwaitingChoice(false); }
  function continueConversation() { setFeedback(null); setTranscript(""); setAwaitingChoice(false); setTurn((current) => Math.min(current + 1, scenario.dialogue.length)); }
  function hearTarget() { if (target) void provider.current?.speak(target); }

  function switchMode(next: VoiceMode) {
    provider.current?.stop(); provider.current = null;
    setMode(next); setStatus("ready"); setError(""); setFeedback(null); setTranscript(""); setTurn(0); setConversation([]); setAwaitingChoice(false);
  }

  return (
    <main className="page-shell min-h-screen">
      <header className="flex items-center justify-between py-2"><Brand /><Link href="/mission" className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)]"><ArrowLeft size={16} /> Mission</Link></header>
      <section className="mx-auto mt-9 max-w-3xl">
        <p className="text-center text-sm font-bold uppercase tracking-[.15em] text-[var(--coral)]">Live family dinner role-play</p>
        <h1 className="serif mt-3 text-center text-4xl font-bold sm:text-5xl">{scenario.mission.title}.</h1>
        <p className="mx-auto mt-4 max-w-xl text-center leading-7 text-[var(--muted)]">Free practice is always ready. Switch on Realtime only when you want the live OpenAI conversation.</p>
        <div className="mx-auto mt-7 flex w-fit rounded-full border border-[#dce6df] bg-white p-1"><button onClick={() => switchMode("free")} className={`rounded-full px-4 py-2 text-sm font-bold ${mode === "free" ? "bg-[var(--leaf)] text-white" : "text-[var(--muted)]"}`}>Free browser voice</button><button onClick={() => switchMode("realtime")} className={`rounded-full px-4 py-2 text-sm font-bold ${mode === "realtime" ? "bg-[var(--leaf)] text-white" : "text-[var(--muted)]"}`}>OpenAI Realtime <span className="ml-1 text-xs opacity-75">mini</span></button></div>
        <div className="paper mt-7 overflow-hidden rounded-[2rem]">
          <div className="bg-[#f3ede0] p-7 text-center sm:p-10"><div className={`mx-auto grid h-28 w-28 place-items-center rounded-full border-8 ${status === "live" ? "border-[#9ed9bd] bg-[var(--jade)]" : "border-white bg-[var(--coral)]"}`}><span className="serif text-4xl font-bold text-white">{speaker.avatar}</span></div><p className="serif mt-5 text-3xl font-bold">{speaker.name}</p><p className="mt-1 font-medium text-[var(--muted)]">{mode === "free" ? "Free scripted practice · Southern Vietnamese" : "OpenAI Realtime mini · Southern Vietnamese"}</p>{status === "listening" && <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-bold text-[var(--leaf)]"><Radio size={15} /> Listening…</p>}</div>
          <div className="p-7 sm:p-10">
            {status === "ready" && !complete && <button onClick={start} className="button-primary mx-auto flex items-center gap-2 rounded-full px-7 py-4 font-bold"><Mic size={19} /> Start with {speaker.name}</button>}
            {conversation.length > 0 && <div className="mb-7 space-y-3">{conversation.map((line, index) => <article key={`${line.vietnamese}-${index}`} className="mr-auto max-w-[90%] rounded-2xl rounded-tl-sm bg-[#f5f0e6] p-4"><p className="font-bold">{speaker.name}: {line.vietnamese}</p><p className="mt-1 text-sm text-[var(--muted)]">{line.english}</p></article>)}</div>}
            {status !== "ready" && !complete && <><p className="text-center text-sm font-bold uppercase tracking-[.12em] text-[var(--coral)]">Say this now</p><p className="serif mt-2 text-center text-3xl font-bold">{target}</p><p className="mt-2 text-center text-sm italic text-[var(--muted)]">{phrase?.pronunciation}</p><p className="mt-1 text-center text-sm font-semibold text-[var(--leaf)]">{phrase?.meaning}</p><p className="mx-auto mt-2 max-w-xl text-center text-xs leading-5 text-[var(--muted)]">{phrase?.naturalNote}</p>{!awaitingChoice ? <div className="mt-7 flex flex-wrap justify-center gap-3"><button onClick={() => provider.current?.listen()} className="button-primary inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold"><Mic size={18} /> {status === "listening" ? "Listening…" : "Say it"}</button><button onClick={tapPhrase} className="button-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold"><Volume2 size={18} /> Tap the phrase</button><button onClick={hearTarget} className="button-secondary inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold"><Volume2 size={18} /> Hear {speaker.name} say it</button></div> : <div className="mt-7 flex flex-wrap justify-center gap-3"><button onClick={retry} className="button-secondary rounded-full px-5 py-3 font-bold">Try again</button><button onClick={continueConversation} className="button-primary rounded-full px-5 py-3 font-bold">Continue →</button></div>}</>}
            {feedback && <div className="mt-7 rounded-2xl bg-[var(--jade)] p-5"><p className="font-bold text-[var(--leaf)]">{feedback.score}% · {feedback.title}</p><p className="mt-1 text-sm">{feedback.detail}</p><p className="mt-2 text-sm font-semibold text-[var(--leaf)]">Try: {feedback.hint}</p></div>}
            {transcript && <p className="mt-5 text-center text-sm text-[var(--muted)]">You said: “{transcript}”</p>}
            {complete && <div className="text-center"><p className="serif text-3xl font-bold">Má understood you.</p><p className="mt-2 text-[var(--muted)]">You just made it from stranger to warming up.</p><Link href="/mission" className="button-primary mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold no-underline"><Check size={18} /> Finish today’s mission</Link></div>}
            {error && <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm font-bold text-[#a44532]"><AlertCircle size={17} /> {error}</p>}
            {status !== "ready" && !complete && <button onClick={() => { provider.current?.stop(); setStatus("ready"); }} className="mx-auto mt-8 flex items-center gap-2 text-sm font-bold text-[#a44532]"><PhoneOff size={17} /> End practice</button>}
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-[var(--muted)]">Recognition misses never stop the mission: every line has a tap-to-play fallback.</p>
      </section>
    </main>
  );
}
