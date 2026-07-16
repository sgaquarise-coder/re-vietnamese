"use client";

import { ArrowRight, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/brand";
import { saveProfile } from "@/lib/storage/profile";
import { defaultProfile, type LearnerProfile } from "@/types/profile";

const steps = ["Your relationship", "Her family", "Your moment"];

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<LearnerProfile>(defaultProfile);
  const update = <K extends keyof LearnerProfile>(key: K, value: LearnerProfile[K]) => setProfile((current) => ({ ...current, [key]: value }));
  const finish = () => { saveProfile(profile); router.push("/mission"); };

  return (
    <main className="page-shell min-h-screen">
      <header className="flex items-center justify-between py-2"><Brand /><span className="text-sm font-medium text-[var(--muted)]">Step {step + 1} of 3</span></header>
      <div className="mx-auto mt-10 max-w-2xl">
        <div className="mb-10 flex gap-2">{steps.map((label, index) => <div key={label} className="flex-1"><div className={`h-2 rounded-full ${index <= step ? "bg-[var(--leaf)]" : "bg-[#e5e2d9]"}`} /><p className={`mt-2 text-xs font-bold ${index === step ? "text-[var(--leaf)]" : "text-[var(--muted)]"}`}>{label}</p></div>)}</div>
        <section className="paper rounded-[2rem] p-7 sm:p-10">
          {step === 0 && <div><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">Let’s make this personal</p><h1 className="serif mt-3 text-4xl font-bold">Who are you becoming family with?</h1><p className="mt-3 text-[var(--muted)]">Rể will shape every practice around this relationship.</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{(["girlfriend", "fiancee", "wife"] as const).map((value) => <button key={value} onClick={() => update("relationshipStage", value)} className={`rounded-2xl border p-5 text-left capitalize ${profile.relationshipStage === value ? "border-[var(--leaf)] bg-[var(--jade)]" : "border-[#e6e0d7]"}`}>{value === "fiancee" ? "Fiancée" : `My ${value}`}</button>)}</div><label className="mt-6 block text-sm font-bold">Your name <input value={profile.learnerName} onChange={(event) => update("learnerName", event.target.value)} placeholder="Jeremy" className="mt-2 w-full rounded-xl border border-[#dedbd2] bg-white px-4 py-3 outline-none focus:border-[var(--leaf)]" /></label></div>}
          {step === 1 && <div><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">The detail that matters</p><h1 className="serif mt-3 text-4xl font-bold">Where is her family from?</h1><p className="mt-3 text-[var(--muted)]">This changes tones, vocabulary, and how you address them.</p><div className="mt-8 grid gap-3 sm:grid-cols-3">{(["south", "north", "central"] as const).map((value) => <button key={value} onClick={() => update("region", value)} className={`rounded-2xl border p-5 text-left capitalize ${profile.region === value ? "border-[var(--leaf)] bg-[var(--jade)]" : "border-[#e6e0d7]"}`}>{value}{value === "south" && <span className="mt-1 block text-xs text-[var(--leaf)]">Recommended</span>}</button>)}</div><div className="mt-7 grid gap-5 sm:grid-cols-2"><label className="text-sm font-bold">Mother’s name <input value={profile.motherName} onChange={(event) => update("motherName", event.target.value)} placeholder="Má" className="mt-2 w-full rounded-xl border border-[#dedbd2] bg-white px-4 py-3" /></label><label className="text-sm font-bold">Father’s name <input value={profile.fatherName} onChange={(event) => update("fatherName", event.target.value)} placeholder="Ba" className="mt-2 w-full rounded-xl border border-[#dedbd2] bg-white px-4 py-3" /></label></div></div>}
          {step === 2 && <div><p className="text-sm font-bold uppercase tracking-[.14em] text-[var(--coral)]">Your first real moment</p><h1 className="serif mt-3 text-4xl font-bold">What are you getting ready for?</h1><p className="mt-3 text-[var(--muted)]">A clear deadline gives your daily practice a reason to matter.</p><label className="mt-8 block text-sm font-bold">I’m preparing for <input value={profile.deadline} onChange={(event) => update("deadline", event.target.value)} placeholder="Meeting them at Tết in three months" className="mt-2 w-full rounded-xl border border-[#dedbd2] bg-white px-4 py-3" /></label><p className="mt-7 text-sm font-bold">How much Vietnamese do you speak now?</p><div className="mt-3 grid gap-3 sm:grid-cols-2">{(["beginner", "some_words"] as const).map((value) => <button key={value} onClick={() => update("experienceLevel", value)} className={`rounded-2xl border p-5 text-left ${profile.experienceLevel === value ? "border-[var(--leaf)] bg-[var(--jade)]" : "border-[#e6e0d7]"}`}><span className="font-bold">{value === "beginner" ? "Starting from zero" : "I know a few words"}</span><span className="mt-1 block text-sm text-[var(--muted)]">{value === "beginner" ? "We’ll build confidence from your first sound." : "We’ll meet you where you are."}</span></button>)}</div></div>}
          <div className="mt-10 flex items-center justify-between"><button onClick={() => setStep((current) => current - 1)} disabled={step === 0} className="inline-flex items-center gap-1 text-sm font-bold disabled:invisible"><ChevronLeft size={17} /> Back</button><button onClick={() => step === 2 ? finish() : setStep((current) => current + 1)} className="button-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold">{step === 2 ? "Build my first mission" : "Continue"}<ArrowRight size={18} /></button></div>
        </section>
      </div>
    </main>
  );
}
