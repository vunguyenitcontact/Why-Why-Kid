/**
 * Audio narration helpers — Web Speech API wrapper + a tiny pub-sub
 * so multiple SpeakButtons stay in sync (only one plays at a time).
 *
 * MVP rules: no paid TTS APIs, no third-party libs, browser-only.
 */

export type SpeakLang = "vi-VN" | "en-US";

export interface SpeakOptions {
  text: string;
  lang: SpeakLang;
  rate?: number;
  pitch?: number;
  onEnd?: () => void;
  onError?: (err: Error) => void;
}

/* -------------------------------------------------------------------------- */
/*  Active-owner pub/sub                                                      */
/* -------------------------------------------------------------------------- */

let activeOwner: string | null = null;
const ownerListeners = new Set<(owner: string | null) => void>();

export function getActiveOwner(): string | null {
  return activeOwner;
}

export function setActiveOwner(id: string | null): void {
  if (activeOwner === id) return;
  activeOwner = id;
  ownerListeners.forEach((fn) => fn(id));
}

export function subscribeActiveOwner(fn: (owner: string | null) => void): () => void {
  ownerListeners.add(fn);
  return () => {
    ownerListeners.delete(fn);
  };
}

/* -------------------------------------------------------------------------- */
/*  Capability check                                                          */
/* -------------------------------------------------------------------------- */

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

/* -------------------------------------------------------------------------- */
/*  Voice selection (async — voices may load lazily)                          */
/* -------------------------------------------------------------------------- */

export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  if (!isSpeechSupported()) return Promise.resolve([]);
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    const handler = () => {
      resolve(window.speechSynthesis.getVoices());
    };
    window.speechSynthesis.onvoiceschanged = handler;
    // Some browsers never fire onvoiceschanged — fall back after 1s
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 1000);
  });
}

export function getVoiceForLang(lang: SpeakLang): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  let voice = voices.find((v) => v.lang === lang);
  if (!voice) {
    const prefix = lang.split("-")[0];
    voice = voices.find((v) => v.lang.startsWith(prefix));
  }
  return voice ?? null;
}

/** Quick check used by SpeakButton to show a soft warning when needed. */
export function hasVoiceForLang(lang: SpeakLang): boolean {
  return getVoiceForLang(lang) !== null;
}

/* -------------------------------------------------------------------------- */
/*  Text preparation + chunking                                               */
/* -------------------------------------------------------------------------- */

export function prepareForTTS(text: string): string {
  return text
    .replace(/\[.*?\]/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/[#*_~`]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\n/g, ". ")
    .trim();
}

export function splitIntoChunks(text: string, maxLength = 200): string[] {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if ((current + sentence).length > maxLength && current) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

/* -------------------------------------------------------------------------- */
/*  Cancel (TTS only — HTMLAudio is owned by the calling component)           */
/* -------------------------------------------------------------------------- */

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  setActiveOwner(null);
}

/* -------------------------------------------------------------------------- */
/*  Speak — chunks long text and queues utterances sequentially               */
/* -------------------------------------------------------------------------- */

const DEFAULT_RATE: Record<SpeakLang, number> = {
  "vi-VN": 0.85,
  "en-US": 0.8,
};
const DEFAULT_PITCH = 1.1;

/**
 * Speaks the given text. Cancels any active speech first.
 * Returns true if speech actually started, false if unsupported.
 */
export function speak(opts: SpeakOptions): boolean {
  if (!isSpeechSupported()) {
    opts.onError?.(new Error("Speech synthesis not supported"));
    return false;
  }

  // Always cancel previous before starting a new one.
  window.speechSynthesis.cancel();

  const cleaned = prepareForTTS(opts.text);
  if (!cleaned) {
    opts.onEnd?.();
    return false;
  }

  const chunks = splitIntoChunks(cleaned);
  const voice = getVoiceForLang(opts.lang);
  const rate = opts.rate ?? DEFAULT_RATE[opts.lang];
  const pitch = opts.pitch ?? DEFAULT_PITCH;

  let cancelled = false;
  let chunkIdx = 0;

  const speakNext = (): void => {
    if (cancelled || chunkIdx >= chunks.length) {
      if (!cancelled) opts.onEnd?.();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunks[chunkIdx]);
    utterance.lang = opts.lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      chunkIdx += 1;
      speakNext();
    };
    utterance.onerror = (ev) => {
      // Browsers fire onerror with "interrupted" or "canceled" on cancel().
      // Treat those as a user-initiated stop, not a real error.
      const reason = ev.error || "";
      if (reason === "interrupted" || reason === "canceled") {
        cancelled = true;
        return;
      }
      cancelled = true;
      opts.onError?.(new Error(reason || "Speech error"));
    };

    window.speechSynthesis.speak(utterance);
  };

  speakNext();
  return true;
}
