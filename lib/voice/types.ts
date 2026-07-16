export type VoiceMode = "free" | "realtime";

export type VoiceCallbacks = {
  onTranscript: (text: string) => void;
  onReply?: (text: string) => void;
  onError: (message: string) => void;
  onStatus: (status: "ready" | "listening" | "live") => void;
};

export interface VoiceProvider {
  readonly mode: VoiceMode;
  readonly isSupported: boolean;
  start(): Promise<void>;
  listen(): void;
  speak(text: string): Promise<void>;
  stop(): void;
}
