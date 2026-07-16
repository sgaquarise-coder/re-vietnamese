# Rể

**Speak Vietnamese with the family you’re marrying into.**

Rể is a voice-first, five-minute daily Vietnamese practice app for people preparing to speak with their Vietnamese in-laws. The demo path is a first Tết dinner with Má: learn three Southern Vietnamese lines, practise them in free browser voice mode or OpenAI Realtime, then see the relationship meter move.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Free Browser Voice is the default and needs no OpenAI key. It uses browser speech recognition (`vi-VN`) and a scripted dialogue with a tap-the-phrase fallback. Add `FISH_AUDIO_API_KEY` for Fish Audio’s native Vietnamese Má voice; it safely falls back to browser speech if unavailable. OpenAI Realtime is an opt-in mode; add `OPENAI_API_KEY` to enable it.

## How Codex was used

Codex was used as the implementation partner: it scaffolded the Next.js/TypeScript/Tailwind app, built the onboarding and personalised Tết mission, implemented the hybrid voice architecture, and added local SM-2 review scheduling. It also checked official OpenAI documentation while wiring the server-side WebRTC session route and selected the lower-cost `gpt-realtime-2.1-mini` model for the opt-in live mode. Product direction, user problem, Vietnamese learning focus, and final creative decisions came from Jeremy.
