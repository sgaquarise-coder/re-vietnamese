# Codex kickoff prompt (paste this into the fresh session)

---

We're building my **OpenAI Build Week** entry (education category). It's a real competition submission AND a tool I'll use every day. Full spec is in `BRIEF.md` in this folder — read it first.

**Working name:** Rể ("son-in-law"). Tagline: "Speak Vietnamese with the family you're marrying into."

**The problem:** I can't speak Vietnamese and I'm terrified of talking to my Vietnamese partner's parents — my future in-laws. I already own passive Vietnamese content (a YouTube channel, articles) and never touch it. Passive has already failed. So the app has to be **active, voice-first, personal, fun, and under 5 minutes a day** or it fails.

**Target user:** guys dating/engaged/married to a Vietnamese woman, anxious they can't talk to her family.

**Goal:** total beginner → conversational, in-law-ready spoken Vietnamese in ~6 months.

**Method (research-backed):** tones & pronunciation first (Vietnamese is tonal — the #1 wall), speak from day one, personalised comprehensible input about MY life, spaced repetition of what I fumbled, task-based scenarios (survive Sunday lunch, toast at the engagement, small talk with Má), correct **dialect + kinship address** (North/Central/South differ; addressing in-laws correctly is the real skill), and a habit loop with a "stranger → welcomed son-in-law" relationship meter.

**MVP (5 pieces, see BRIEF.md §5):**
1. **Onboarding** — relationship stage, her family's region (default South), in-laws' names, my level & deadline. Everything personalises off this.
2. **Daily Mission (~5 min):** tone warm-up → learn 3–5 phrases → live role-play → SRS review.
3. **Live voice role-play ⭐ (the demo centrepiece):** OpenAI **Realtime API** (speech-to-speech, WebRTC). The AI plays "Má" at a family dinner — speaks Vietnamese in the chosen dialect, understands my broken attempts, replies in character, gently corrects.
4. **Tone/pronunciation feedback** — score each tone + tricky sound, let me retry.
5. **Progress** — streak, relationship meter, phrasebook I can use at a real dinner.

**Stack:** Next.js + TypeScript + Tailwind. **OpenAI Realtime API** for voice, **gpt-4o / gpt-4o-audio** for content + tone feedback, **OpenAI TTS** for native audio, Whisper for transcription, hand-rolled SM-2 for SRS, local JSON/SQLite for the demo (Supabase optional). **Use OpenAI models — this is an OpenAI hackathon.**

**Build order:** scaffold + onboarding → nail the Realtime voice role-play with ONE scenario → tone feedback → phrases + SRS → progress/relationship meter/phrasebook → polish the demo path + seed 5–7 in-law scenarios.

**What wins:** a flawless 2–3 min happy path with the emotional hook — "onboard as a guy meeting his girlfriend's Southern parents at Tết → do a mission → have a live voice call with Má in Vietnamese → watch the relationship meter tick up." Protect that core loop above feature count. Keep it in this git repo with clean history.

Start by reading BRIEF.md, then propose a concrete file structure and the first scaffold before writing lots of code.
