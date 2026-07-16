# Rể — Build Week project brief

> **Working name:** Rể (Vietnamese for *son-in-law*, pronounced roughly "zeh"/"reh").
> Tagline: **"Speak Vietnamese with the family you're marrying into."**
> Alternatives if the name doesn't land: *Ba Má* (Mom & Dad), *Thương* (to cherish), *ChàoVN*.
> The name is a one-line constant — change freely.

This is Jeremy's **second OpenAI Build Week entry** (the first was the Charity Growth Engine, now at `/Users/jem/Charity/charity-growth-engine`). This one is in the **education** category. It must be both a genuine Build Week competition entry **and** a tool Jeremy actually opens every day.

---

## 1. The problem (why this exists)

Jeremy cannot speak Vietnamese. He has a Vietnamese partner and is terrified of the moment he has to sit at a family dinner and talk to her **parents** — his future in-laws — and have nothing to say. That is the real, emotional, specific pain.

He already owns passive Vietnamese content (the `hocvietvoiai` YouTube channel that auto-generates, and Lady Networking articles). **He never watches or reads any of it.** Passive content has already failed for this exact user. So the #1 product constraint is:

> **It must be active, fun, personal, and short enough that he opens it every single day for 6 months.**

If it isn't a daily habit, it has failed — no matter how good the lessons are.

## 2. Target user

Men (like Jeremy) who are dating / engaged / married to a Vietnamese woman and are anxious they can't communicate with her **parents and family**. Not tourists. Not students. People with a *relationship* on the line and a real deadline (a visit, an engagement, Tết, a wedding). The emotional stakes are the moat — no big app serves this niche.

## 3. The goal

Take a total beginner to **conversational, in-law-ready spoken Vietnamese in ~6 months**, measured by "can hold a warm 5-minute family-dinner conversation," not by grammar tests.

---

## 4. The method — what the research says actually works

Synthesised from language-acquisition research + the 2026 AI-tutor market (Speak, ELSA, Talkio, Pimsleur, Fluent Forever). The winning stack for *speaking fluency specifically*:

1. **Tones & pronunciation FIRST.** Vietnamese is tonal (6 tones North / 5 South). This is the #1 wall for English speakers — wrong tone = wrong word ("ma" = ghost vs mother). Plus sounds English speakers have never made (ng-, nh-). Most apps skip this. We lead with it, ELSA-style, with per-tone feedback.
2. **Speak from day one (output).** The hardest, most-skipped, most-important part. Real spoken attempts every session.
3. **Comprehensible input, personalised.** Short dialogues at his level (understands ~90%), about *his* life — his partner's name, her parents, Tết, Sunday lunch — not "the pen is on the table."
4. **Spaced repetition (SRS).** Re-surface the exact phrases he fumbled at expanding intervals (SM-2). This is what makes 6 months compound instead of leak.
5. **Task/scenario-based curriculum.** Not "colours and numbers." Real missions: *survive Sunday family lunch, toast at the engagement, small talk with Má while she cooks, answer "what are your intentions."*
6. **Correct dialect + kinship address.** Northern vs Southern differ in tones, vocab, and how you address people. And Vietnamese **kinship pronouns** (con/anh/em/cháu/bác/cô/chú) are brutal and are *exactly* what he needs — addressing his mother-in-law correctly matters more than verb tenses. This is a genuine differentiator no mainstream app nails.
7. **Habit + fun engine.** Daily 5-min mission, streak, and a warm narrative arc: **stranger → warming up → welcomed son-in-law.** The progression IS the motivation.

**The wedge vs Speak/ELSA/Duolingo:** relationship-specific, family-specific, dialect-specific, and it *role-plays the actual people he's scared to talk to.*

---

## 5. The product (MVP for the demo)

A **voice-first** web app. The star feature is a live voice role-play with his "in-laws." Five pieces:

### A. Onboarding (personalisation — 60 seconds)
- Relationship stage: girlfriend / fiancée / wife
- Her family's region: **North / Central / South** (sets accent, tones, kinship terms) — default **South**
- In-laws' names + what he'll call them (Má/Ba vs Mẹ/Bố)
- His level: total beginner → some words
- His goal & deadline (e.g. "meeting them at Tết in 3 months")
→ Everything below is generated around these answers.

### B. Daily Mission (~5 min, one tap from open)
One scenario per day, four beats:
1. **Tone warm-up** — drill 2–3 tones with instant feedback.
2. **Learn the phrases** — 3–5 key lines for today's scenario, native audio, meaning, and *who you say it to*.
3. **Live role-play** ⭐ — voice conversation with the in-law character (see C).
4. **SRS review** — re-surface past phrases that are due.

### C. Voice role-play (the wow / the demo centrepiece) — HYBRID voice
The AI plays **"Má"** (mother-in-law) at a family dinner, or "Ba," or the partner translating. Warm, encouraging persona — this is his future family, not a drill sergeant. **Two voice providers behind one interface** (a `VoiceProvider` abstraction — build both, toggle in settings):

- **FREE mode (default — keeps the app free forever for daily use):**
  - Voice in: browser **Web Speech API** (`webkitSpeechRecognition`, `lang='vi-VN'`) — transcribes his spoken attempts. Fuzzy/keyword match against expected lines; forgiving of heavy accent; always a tap-the-phrase fallback so it never dead-ends.
  - Voice out: browser **`speechSynthesis`** with a **vi-VN** voice (e.g. Chrome "Google Tiếng Việt"); pick from `getVoices()`, fall back gracefully.
  - Brain: a **branching scripted dialogue** from baked content (see below) — authentic, correct, zero-latency, no key.
- **PREMIUM / DEMO mode (record the winning video with this):**
  - **OpenAI Realtime API** (`gpt-4o-mini-realtime`, speech-to-speech, WebRTC) — open-ended natural voice conversation. Reads `OPENAI_API_KEY`. Funded by a ~$5 top-up (mini-realtime ≈ 2–3 hrs of talk on $5 — covers all testing + the 3-min recording with room to spare).
  - This is the magical demo: he speaks Vietnamese, Má replies live and in character, gently corrects, adapts to his level.

**Shared backbone — baked content generated by Codex (GPT-5.x) at BUILD time:** the curriculum, scenarios, Má's lines + branches, tone-marked phrases, kinship-correct address forms, and N/C/S dialect variants are all pre-generated by Codex and baked into JSON. This underpins the free mode's dialogue AND every lesson/phrase/SRS card — and it's the core **"built with OpenAI"** story (same pattern that worked for Charity Growth Engine).

### D. Pronunciation / tone feedback — HYBRID
- **Free mode:** use the Web Speech **transcript** as a proxy — right words heard = pronunciation close; a misheard syllable = flag which tone likely slipped, show the fix. Pair with **build-time-generated "common mistake" hints** per phrase (Codex writes these).
- **Premium mode:** the Realtime tutor corrects naturally in conversation; optionally richer tone notes via `gpt-4o-audio`.
- Either way: let him retry until it lands.

### E. Progress & real-world carry-out
- Streak, phrases mastered, scenarios unlocked.
- **Relationship meter:** stranger → warming up → welcomed. (Emotional gamification tied to the real goal.)
- A **cheat-sheet / phrasebook** of everything learned, usable in a real dinner.

---

## 6. Tech stack (hackathon-fast, HYBRID voice, strong OpenAI theme-alignment)

- **Next.js + TypeScript + Tailwind** (deploy Vercel, or run local for the demo — record the demo in **Chrome**, where Web Speech works).
- **Voice = a `VoiceProvider` abstraction with two implementations:**
  - Free: browser **Web Speech API** — `webkitSpeechRecognition` (vi-VN STT) + `speechSynthesis` (vi-VN TTS). $0, default.
  - Premium/demo: **OpenAI Realtime API** (`gpt-4o-mini-realtime`, WebRTC) — reads `OPENAI_API_KEY`, funded by ~$5.
- **Build-time content generation via Codex (GPT-5.x):** all Vietnamese scenarios, dialogue branches, tone-marked phrases, kinship/dialect variants, and "common mistake" hints are generated by Codex and baked into JSON. Optionally `gpt-4o-audio` for richer tone notes in premium mode.
- **SM-2 spaced repetition**, hand-rolled (small).
- **Persistence:** local JSON / SQLite (or `localStorage`) for the demo. Supabase optional/stretch (a Supabase MCP is available in Jeremy's env) — don't let it block the demo.
- **Theme alignment:** built through Codex (GPT-5.x); all content OpenAI-generated; premium voice = OpenAI Realtime. Keep the "how Codex was used" story front-and-centre.

## 7. What must be demonstrable (judging = running code / innovation / real-world impact / theme, ~25% each)

A 2–3 minute demo that lands the emotional story:
1. Onboard as "guy meeting his Southern girlfriend's parents at Tết."
2. Do today's mission: nail a tone, learn 3 phrases.
3. **Live voice call with "Má"** — speak Vietnamese, get understood, get a warm reply + one correction.
4. See the relationship meter tick up and the streak start.
Keep the happy path rock-solid; breadth is secondary to a flawless core loop + the emotional hook.

## 8. Guardrails / gotchas

- **Authenticity is the product.** Vietnamese kinship terms and pronouns are easy to get subtly wrong and a native speaker will notice instantly. Get the in-law address forms right per dialect; when unsure, keep phrases simple and correct over fancy.
- **Latency kills the magic** in voice — stream everything, keep turns snappy.
- **Beginner-safe:** the AI must understand heavily accented, broken, half-English attempts and never make the user feel stupid. Warmth over correctness.
- **Daily-habit first:** if it's not fun and <5 min, it fails Jeremy's own test. Protect the streak/mission loop above feature count.
- Don't rebuild the passive-video approach — that already failed for this user.

## 8b. Build Week submission requirements (this is a Devpost hackathon — build submission-ready)

From the first entry (Charity Growth Engine), the hard requirements are:
- **Deadline: 22 Jul 2026, 8am SGT** (21 Jul 5pm PT). ~6 days from now.
- **Education track** (the first entry took Work & Productivity; a 2nd entry must be substantially different — this is).
- **Must be built THROUGH Codex CLI + GPT-5.x** and submit a **Codex session ID** (Devpost has a *dedicated `/feedback` Session ID field* — separate from testing instructions; forgetting it fails Submit).
- **Fresh repo, new work only** (judged on work done 13–21 Jul). Repo must be public OR shared with `testing@devpost.com` + `build-week-event@openai.com`.
- **<3-min YouTube demo** with voiceover, including **how Codex was used**.
- **README** section: "How Codex was used" (Codex collaboration story).
- Devpost form: name, elevator pitch, Markdown story, built-with tags, video, repo, session ID.

**Judging (~25% each):** running code · innovation/creativity · real-world impact · theme alignment. → protect a flawless demo happy path + the emotional hook above feature breadth.

## 8c. ⚠️ Runtime cost reality (READ — affects architecture)

The $100 Build Week promo = **Codex credits on ChatGPT** (funds Codex *building* the app). It is **NOT** platform API credit. Jeremy's `platform.openai.com` API balance is **$0**.

The star feature (OpenAI **Realtime API** voice role-play) is a *live, interactive* call — unlike the first entry's text generation, **it cannot be pre-baked into sample JSON**. A voice conversation must run live against a funded API key.

**Resolution (pending Jeremy's confirmation — see the decision he was asked):** default plan is to fund a real OpenAI API key with a small amount (a few dollars covers all demo testing + the 3-min recording) so the Realtime demo genuinely works on camera, then submit. Build the app to read a real `OPENAI_API_KEY` at runtime. **Do not build a fake "demo batch" for the voice feature** — a faked conversation reads as fake and loses the "running code" + "theme alignment" marks. If Jeremy chooses the zero-cost path instead, swap the voice layer to the browser's free Web Speech API (vi-VN STT + TTS) with a cheap text model as the brain — confirm before building.

## 9. Build order (suggested)
1. Scaffold Next.js + onboarding + personalisation state.
2. Realtime voice role-play with one scenario ("family dinner with Má") — get the core loop flawless.
3. Tone warm-up + pronunciation feedback.
4. Phrase teaching + SRS.
5. Progress / relationship meter / streak / phrasebook.
6. Polish the demo path + seed 5–7 in-law scenarios.

---

*Full context lives here; the compact kickoff prompt is in `CODEX-PROMPT.md`.*
