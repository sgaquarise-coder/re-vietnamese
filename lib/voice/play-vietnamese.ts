export async function playVietnamese(text: string) {
  try {
    const response = await fetch("/api/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
    if (!response.ok) throw new Error("Fish TTS unavailable");
    const url = URL.createObjectURL(await response.blob()); const audio = new Audio(url);
    await new Promise<void>((resolve, reject) => { audio.onended = () => resolve(); audio.onerror = () => reject(new Error("Audio failed")); audio.play().catch(reject); });
    URL.revokeObjectURL(url);
  } catch {
    const utterance = new SpeechSynthesisUtterance(text); utterance.lang = "vi-VN"; utterance.rate = 0.86;
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(utterance);
  }
}
