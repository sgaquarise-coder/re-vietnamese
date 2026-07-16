"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, Mic, MicOff, PhoneOff, Radio, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";
import { getProfile } from "@/lib/storage/profile";
import type { LearnerProfile } from "@/types/profile";

type CallStatus = "ready" | "connecting" | "live" | "error" | "ended";

export default function RoleplayPage() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);
  const [status, setStatus] = useState<CallStatus>("ready");
  const [error, setError] = useState("");
  const [heard, setHeard] = useState<string[]>([]);
  const peer = useRef<RTCPeerConnection | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const remoteAudio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setProfile(getProfile());
    return () => endCall();
  }, []);

  const mother = profile?.motherName?.trim() || "Má";
  const learner = profile?.learnerName?.trim() || "";

  async function startCall() {
    setStatus("connecting"); setError("");
    try {
      const connection = new RTCPeerConnection();
      peer.current = connection;
      connection.ontrack = (event) => {
        if (remoteAudio.current) { remoteAudio.current.srcObject = event.streams[0]; remoteAudio.current.play().catch(() => undefined); }
      };
      const microphone = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.current = microphone;
      microphone.getTracks().forEach((track) => connection.addTrack(track, microphone));
      const events = connection.createDataChannel("oai-events");
      events.addEventListener("message", (event) => {
        try {
          const message = JSON.parse(event.data);
          if (message.type === "conversation.item.input_audio_transcription.completed") setHeard((current) => [...current.slice(-2), message.transcript]);
        } catch { /* Audio is the primary interface; ignore non-JSON events. */ }
      });
      events.addEventListener("open", () => {
        events.send(JSON.stringify({ type: "response.create", response: { modalities: ["audio", "text"], instructions: `Greet ${learner || "your daughter's partner"} warmly now and invite them to say: Con chào ${mother}.` } }));
      });
      const offer = await connection.createOffer();
      await connection.setLocalDescription(offer);
      const response = await fetch("/api/realtime/session", { method: "POST", headers: { "Content-Type": "application/sdp", "x-re-mother": mother, "x-re-learner": learner }, body: offer.sdp });
      if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Couldn’t start the voice call.");
      await connection.setRemoteDescription({ type: "answer", sdp: await response.text() });
      setStatus("live");
    } catch (cause) {
      console.error(cause); endCall(); setError(cause instanceof Error ? cause.message : "Couldn’t start the voice call."); setStatus("error");
    }
  }

  function endCall() {
    stream.current?.getTracks().forEach((track) => track.stop()); stream.current = null;
    peer.current?.close(); peer.current = null;
    if (remoteAudio.current) remoteAudio.current.srcObject = null;
    setStatus((current) => current === "error" ? current : "ended");
  }

  const live = status === "live";
  return <main className="page-shell min-h-screen"><audio ref={remoteAudio} autoPlay /><header className="flex items-center justify-between py-2"><Brand /><Link href="/mission" className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)]"><ArrowLeft size={16} /> Mission</Link></header><section className="mx-auto mt-10 max-w-3xl"><p className="text-center text-sm font-bold uppercase tracking-[.15em] text-[var(--coral)]">Live family dinner role-play</p><h1 className="serif mt-3 text-center text-4xl font-bold sm:text-5xl">Talk with {mother}.</h1><p className="mx-auto mt-4 max-w-xl text-center leading-7 text-[var(--muted)]">She hears the attempt—not the mistake. Take your time; she’ll meet you there.</p><div className="paper mt-10 overflow-hidden rounded-[2rem]"><div className="bg-[#f3ede0] p-8 text-center sm:p-12"><div className={`mx-auto grid h-32 w-32 place-items-center rounded-full border-8 ${live ? "animate-pulse border-[#9ed9bd] bg-[var(--jade)]" : "border-white bg-[var(--coral)]"}`}><span className="serif text-5xl font-bold text-white">M</span></div><p className="serif mt-6 text-3xl font-bold">{mother}</p><p className="mt-1 font-medium text-[var(--muted)]">Your future mother-in-law · Southern Vietnamese</p>{live && <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--jade)] px-3 py-1 text-sm font-bold text-[var(--leaf)]"><Radio size={15} /> Listening with kindness</p>}</div><div className="p-7 sm:p-10">{status === "ready" && <><p className="text-center font-bold">Start with: <span className="serif text-xl">“Con chào {mother}.”</span></p><button onClick={startCall} className="button-primary mx-auto mt-7 flex items-center gap-2 rounded-full px-7 py-4 font-bold"><Mic size={19} /> Start the conversation</button></>}{status === "connecting" && <p className="flex items-center justify-center gap-2 font-bold text-[var(--leaf)]"><Radio className="animate-pulse" /> Bringing you to the dinner table…</p>}{live && <div className="text-center"><p className="font-bold">Speak naturally. {mother} will answer out loud.</p><p className="mt-2 text-sm text-[var(--muted)]">Try: “Con chào {mother}.” Then pause and listen.</p><button onClick={endCall} className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#edc7be] px-6 py-3 font-bold text-[#a44532]"><PhoneOff size={18} /> End practice</button></div>}{status === "ended" && <div className="text-center"><p className="serif text-2xl font-bold">You showed up.</p><p className="mt-2 text-[var(--muted)]">That’s how strangers become family.</p><Link href="/mission" className="button-primary mt-6 inline-flex rounded-full px-6 py-3 font-bold no-underline">Finish today’s mission</Link></div>}{status === "error" && <div className="text-center"><p className="inline-flex items-center gap-2 font-bold text-[#a44532]"><AlertCircle size={18} /> {error}</p><p className="mt-3 text-sm text-[var(--muted)]">Add OPENAI_API_KEY to .env.local, then restart the development server.</p><button onClick={startCall} className="button-secondary mt-6 inline-flex rounded-full px-6 py-3 font-bold">Try again</button></div>}{heard.length > 0 && <div className="mt-7 rounded-2xl bg-[var(--jade)] p-4"><p className="flex items-center gap-2 text-sm font-bold text-[var(--leaf)]"><Volume2 size={16} /> {mother} heard you say</p>{heard.map((line) => <p key={line} className="mt-2 text-sm">“{line}”</p>)}</div>}</div></div><p className="mt-5 flex justify-center gap-2 text-center text-sm text-[var(--muted)]"><MicOff size={16} /> Your microphone turns off when you end the call.</p></section></main>;
}
