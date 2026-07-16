import { createHash, randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

function personaInstructions(speakerName: string, learnerName: string) {
  return `You are ${speakerName}, a warm Southern Vietnamese family member welcoming ${learnerName || "a future family member"} to a family conversation.
Speak primarily in natural, simple Southern Vietnamese. Begin with a short, warm greeting. The learner is a complete beginner: understand broken Vietnamese, silence, English, and a strong accent without embarrassment. Keep every turn short. After a learner attempt, first respond warmly in Vietnamese, then give at most one gentle correction in simple English. Encourage them to try the phrase again. Use the appropriate family address and never test, shame, or overwhelm them. Stay in character as ${speakerName}.`;
}

export async function POST(request: NextRequest) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: "OPENAI_API_KEY is not configured." }, { status: 503 });
  }

  const sdp = await request.text();
  if (!sdp) return NextResponse.json({ error: "Missing WebRTC offer." }, { status: 400 });

  const motherName = request.headers.get("x-re-mother")?.slice(0, 48) || "Má";
  const learnerName = request.headers.get("x-re-learner")?.slice(0, 48) || "";
  const existingId = request.cookies.get("re-session-id")?.value;
  const sessionId = existingId || randomUUID();
  const safetyIdentifier = createHash("sha256").update(sessionId).digest("hex");
  const session = {
    type: "realtime",
    model: "gpt-realtime-2.1-mini",
    audio: { output: { voice: "marin" } },
    instructions: personaInstructions(motherName, learnerName),
  };
  const body = new FormData();
  body.set("sdp", sdp);
  body.set("session", JSON.stringify(session));

  const response = await fetch("https://api.openai.com/v1/realtime/calls", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "OpenAI-Safety-Identifier": safetyIdentifier,
    },
    body,
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error("Realtime session error", response.status, detail);
    return NextResponse.json({ error: "Unable to start the voice session." }, { status: response.status });
  }

  const answer = await response.text();
  const outgoing = new NextResponse(answer, { headers: { "Content-Type": "application/sdp" } });
  if (!existingId) outgoing.cookies.set("re-session-id", sessionId, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 24 * 30 });
  return outgoing;
}
