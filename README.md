# Rể — Speak Vietnamese with the family you're marrying into

Rể (Vietnamese for "son-in-law") is a voice-first Vietnamese coach for anyone dating, engaged to, or married to a Vietnamese partner — built for the moment you meet the family and can't say a word. An OpenAI Build Week project, built with Codex.

## What it does
- **Talk out loud** with Má, Ba, and other relatives across **50 real family scenarios** (first Tết dinner, the engagement toast, asking her father for his blessing, lighting incense at a death anniversary…), grouped into 6 categories.
- A **native Southern Vietnamese voice** replies in character, with **English on both sides** so a total beginner can follow.
- **Hybrid voice:** free by default (browser Web Speech + Fish Audio's native voice), with **OpenAI Realtime** as an opt-in premium mode.
- **Pronoun & Kinship Coach** for the hardest part of Vietnamese — who to call what (con/Má/Ba/Ông/Bà/anh/em/bác/cô/chú/cậu/dì).
- **Tone Gym** — train the six tones with pitch-curve visuals and an ear-training drill.
- **Cultural etiquette cards** — lì xì with two hands, glass lower than your elder's, mời cơm.
- **Personalized AI lessons** — describe your real situation and gpt-4o-mini writes a bespoke scenario.
- **Spaced repetition (SM-2), a searchable phrasebook, a daily streak, and a "stranger → welcomed son-in-law" relationship meter.**

## Run locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Free by default — no keys needed. Optional: `FISH_AUDIO_API_KEY` for the native Vietnamese family voice (falls back to browser speech); `OPENAI_API_KEY` for the personalized-lesson generator (`/custom`) and the opt-in Realtime voice mode.

## Tech
Next.js · TypeScript · Tailwind CSS · OpenAI (Codex, gpt-4o-mini, Realtime API) · Fish Audio · Web Speech API.

## How Codex was used
This entire app was built with Codex, from an empty folder. Codex scaffolded the Next.js/TypeScript/Tailwind project; generated all 50 kinship-correct Southern Vietnamese scenarios plus the tone, kinship, and etiquette content; built the hybrid voice engine (browser Web Speech + Fish Audio + OpenAI Realtime behind one `VoiceProvider` interface); wired the gpt-4o-mini personalized-lesson generator with strict JSON validation; and implemented SM-2 spaced repetition, the dashboard, the daily review, and the phrasebook. Product direction, the Vietnamese-authenticity bar, and the emotional design came from the creator; Codex turned them into working code across many iterative sessions.
