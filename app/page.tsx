"use client";

import Link from "next/link";
import { ArrowRight, Heart, Mic, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { Brand } from "@/components/brand";
import { getProfile } from "@/lib/storage/profile";
import type { LearnerProfile } from "@/types/profile";

export default function Home() {
  const [profile, setProfile] = useState<LearnerProfile | null>(null);

  useEffect(() => setProfile(getProfile()), []);

  const nextHref = profile ? "/mission" : "/onboarding";
  const nextLabel = profile ? "Start today’s mission" : "Meet your future family";

  return (
    <main className="page-shell flex min-h-screen flex-col">
      <header className="flex items-center justify-between py-2">
        <Brand />
        <nav className="flex items-center gap-3"><Link href="/coach" className="text-sm font-bold text-[var(--muted)]">Kinship coach</Link><Link href="/culture" className="text-sm font-bold text-[var(--muted)]">Culture</Link><span className="rounded-full bg-[var(--jade)] px-3 py-1 text-sm font-semibold text-[var(--leaf)]">5 min a day</span></nav>
      </header>

      <section className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <p className="mb-5 flex items-center gap-2 text-sm font-bold uppercase tracking-[.15em] text-[var(--coral)]"><Heart size={16} fill="currentColor" /> Vietnamese for family</p>
          <h1 className="serif max-w-2xl text-5xl font-bold leading-[.98] tracking-tight sm:text-7xl">Speak Vietnamese with the family you’re marrying into.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted)]">A tiny daily practice for the moments that matter: first dinners, Tết, a toast, and the conversation with Má you’ve been putting off.</p>
          <Link href={nextHref} className="button-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-4 font-bold no-underline">
            {nextLabel} <ArrowRight size={19} />
          </Link>
          <p className="mt-4 text-sm text-[var(--muted)]">Voice-first. Dialect-aware. Beginner-safe.</p>
        </div>

        <div className="paper relative overflow-hidden rounded-[2rem] p-7 sm:p-9">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[var(--gold)] opacity-40" />
          <div className="relative">
            <div className="mb-8 flex items-center justify-between"><span className="rounded-full bg-[var(--jade)] px-3 py-1 text-sm font-bold text-[var(--leaf)]">Today’s moment</span><Sparkles className="text-[var(--coral)]" /></div>
            <p className="serif text-3xl font-bold">First Tết dinner with Má</p>
            <p className="mt-3 leading-7 text-[var(--muted)]">She smiles across a noisy table. You know exactly how to say hello.</p>
            <div className="mt-8 rounded-2xl bg-[#f5f0e6] p-5">
              <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--coral)] text-white"><Mic size={20} /></span><div><p className="font-bold">“Con chào Má.”</p><p className="text-sm text-[var(--muted)]">Hello, Má.</p></div></div>
            </div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e6e0d3]"><div className="h-full w-[18%] rounded-full bg-[var(--leaf)]" /></div>
            <p className="mt-2 text-sm font-semibold text-[var(--leaf)]">Stranger → Warming up</p>
          </div>
        </div>
      </section>
    </main>
  );
}
