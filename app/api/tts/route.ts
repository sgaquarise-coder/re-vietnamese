import { NextRequest, NextResponse } from "next/server";
import { FISH_TTS_MODEL, FISH_VIETNAMESE_MA_VOICE_ID } from "@/lib/voice/fish-config";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!process.env.FISH_AUDIO_API_KEY) return NextResponse.json({ error: "Fish Audio is not configured." }, { status: 503 });
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > 1200) return NextResponse.json({ error: "Provide up to 1,200 characters of text." }, { status: 400 });

  const response = await fetch("https://api.fish.audio/v1/tts", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.FISH_AUDIO_API_KEY}`, "Content-Type": "application/json", model: FISH_TTS_MODEL },
    body: JSON.stringify({ text, reference_id: FISH_VIETNAMESE_MA_VOICE_ID, format: "mp3", normalize: true, prosody: { speed: 0.9, volume: 0, normalize_loudness: true } }),
  });
  if (!response.ok) return NextResponse.json({ error: "Fish Audio could not make this reply." }, { status: response.status });
  return new NextResponse(await response.arrayBuffer(), { headers: { "Content-Type": response.headers.get("content-type") || "audio/mpeg", "Cache-Control": "no-store" } });
}
