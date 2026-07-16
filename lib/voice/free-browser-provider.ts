import type { VoiceCallbacks, VoiceProvider } from "./types";

type BrowserRecognition = EventTarget & { lang: string; interimResults: boolean; continuous: boolean; start(): void; stop(): void; onresult: ((event: { results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null; onerror: ((event: { error: string }) => void) | null; onend: (() => void) | null };
type RecognitionConstructor = new () => BrowserRecognition;

let cachedVoices: SpeechSynthesisVoice[] = [];
function refreshVoices() { if (typeof window !== "undefined") cachedVoices = window.speechSynthesis.getVoices(); }
if (typeof window !== "undefined" && "speechSynthesis" in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
}

export class FreeBrowserVoiceProvider implements VoiceProvider {
  readonly mode = "free" as const;
  readonly isSupported: boolean;
  private recognition: BrowserRecognition | null = null;

  constructor(private callbacks: VoiceCallbacks) {
    this.isSupported = typeof window !== "undefined" && Boolean(this.getConstructor()) && "speechSynthesis" in window;
  }

  private getConstructor(): RecognitionConstructor | undefined {
    return (window as typeof window & { webkitSpeechRecognition?: RecognitionConstructor; SpeechRecognition?: RecognitionConstructor }).SpeechRecognition || (window as typeof window & { webkitSpeechRecognition?: RecognitionConstructor }).webkitSpeechRecognition;
  }

  async start() { this.callbacks.onStatus("live"); }

  listen() {
    const Recognition = this.getConstructor();
    if (!Recognition) return this.callbacks.onError("Free voice needs Chrome or another browser with speech recognition. Use the tap-the-phrase fallback below.");
    this.recognition?.stop();
    const recognition = new Recognition();
    this.recognition = recognition;
    recognition.lang = "vi-VN"; recognition.interimResults = false; recognition.continuous = false;
    recognition.onresult = (event) => { this.callbacks.onTranscript(event.results[0][0].transcript); this.callbacks.onStatus("live"); };
    recognition.onerror = (event) => { if (event.error !== "aborted") this.callbacks.onError("I didn’t catch that. Tap the phrase, or try once more."); this.callbacks.onStatus("live"); };
    recognition.onend = () => this.callbacks.onStatus("live");
    this.callbacks.onStatus("listening"); recognition.start();
  }

  async speak(text: string) {
    window.speechSynthesis.cancel();
    try {
      const response = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
      if (!response.ok) throw new Error("Fish TTS unavailable");
      const url = URL.createObjectURL(await response.blob());
      const audio = new Audio(url);
      await new Promise<void>((resolve, reject) => { audio.onended = () => resolve(); audio.onerror = () => reject(new Error("Fish audio failed")); audio.play().catch(reject); });
      URL.revokeObjectURL(url);
      this.callbacks.onReply?.(text);
      return;
    } catch {
      await this.speakWithBrowser(text);
    }
  }

  private speakWithBrowser(text: string) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN"; utterance.rate = 0.86;
    const vietnameseVoice = cachedVoices.find((voice) => voice.lang.toLowerCase().startsWith("vi")) || window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("vi"));
    if (vietnameseVoice) utterance.voice = vietnameseVoice;
    const finished = new Promise<void>((resolve) => { utterance.onend = () => { this.callbacks.onReply?.(text); resolve(); }; utterance.onerror = () => resolve(); });
    window.speechSynthesis.speak(utterance);
    return finished;
  }

  stop() { this.recognition?.stop(); window.speechSynthesis.cancel(); this.callbacks.onStatus("ready"); }
}
