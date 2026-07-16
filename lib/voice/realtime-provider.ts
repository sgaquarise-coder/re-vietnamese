import type { VoiceCallbacks, VoiceProvider } from "./types";

export class RealtimeVoiceProvider implements VoiceProvider {
  readonly mode = "realtime" as const;
  readonly isSupported = typeof window !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia);
  private peer: RTCPeerConnection | null = null;
  private stream: MediaStream | null = null;
  private audio = new Audio();

  constructor(private callbacks: VoiceCallbacks, private speakerName: string, private learnerName: string) { this.audio.autoplay = true; }

  async start() {
    try {
      this.callbacks.onStatus("listening");
      const peer = new RTCPeerConnection(); this.peer = peer;
      peer.ontrack = (event) => { this.audio.srcObject = event.streams[0]; this.audio.play().catch(() => undefined); };
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.stream.getTracks().forEach((track) => peer.addTrack(track, this.stream!));
      const events = peer.createDataChannel("oai-events");
      events.addEventListener("message", (event) => {
        try { const message = JSON.parse(event.data); if (message.type === "conversation.item.input_audio_transcription.completed") this.callbacks.onTranscript(message.transcript); } catch { /* Audio is primary. */ }
      });
      events.addEventListener("open", () => { events.send(JSON.stringify({ type: "response.create", response: { modalities: ["audio", "text"], instructions: `You are ${this.speakerName} in a warm Vietnamese family conversation. Greet ${this.learnerName || "your family member"} warmly now and invite them to say the first respectful phrase.` } })); this.callbacks.onStatus("live"); });
      const offer = await peer.createOffer(); await peer.setLocalDescription(offer);
      const response = await fetch("/api/realtime/session", { method: "POST", headers: { "Content-Type": "application/sdp", "x-re-mother": this.speakerName, "x-re-learner": this.learnerName }, body: offer.sdp });
      if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || "Couldn’t start the live call.");
      await peer.setRemoteDescription({ type: "answer", sdp: await response.text() });
    } catch (error) { this.stop(); this.callbacks.onError(error instanceof Error ? error.message : "Couldn’t start the live call."); }
  }

  listen() { /* Realtime continuously streams the microphone after start. */ }
  async speak() { /* Realtime owns its own response audio. */ }
  stop() { this.stream?.getTracks().forEach((track) => track.stop()); this.stream = null; this.peer?.close(); this.peer = null; this.audio.srcObject = null; this.callbacks.onStatus("ready"); }
}
