export function segmentText(text: string): string[] {
  // Break text into sentences for natural TTS pauses
  const sentences = text
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
  return sentences;
}

export function validateAudioBuffer(buffer: Buffer): boolean {
  // Basic validation for audio buffer
  return buffer.length > 0 && buffer.length < 10 * 1024 * 1024; // Max 10MB
}