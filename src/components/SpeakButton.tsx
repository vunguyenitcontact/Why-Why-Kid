"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  setActiveOwner,
  stopSpeaking,
  subscribeActiveOwner,
  type SpeakLang,
} from "@/lib/audio";

interface SpeakButtonProps {
  /** Text to read aloud. Used by the Web Speech API fallback. */
  text: string;
  /** BCP-47 language tag — drives voice + reading speed. */
  lang: SpeakLang;
  /** Visible label next to the icon. Defaults to "Nghe" / "Listen" by lang. */
  label?: string;
  /** Optional pre-recorded MP3. If provided, plays this file instead of TTS. */
  audioUrl?: string;
  /** Optional extra classes for layout tweaks. */
  className?: string;
  /** Visual size — "sm" for inline use (vocabulary), "md" for section headers. */
  size?: "sm" | "md";
}

const STATE_LABELS: Record<SpeakLang, { listen: string; stop: string; unsupported: string }> = {
  "vi-VN": { listen: "Nghe", stop: "Dừng", unsupported: "Không hỗ trợ" },
  "en-US": { listen: "Listen", stop: "Stop", unsupported: "Not supported" },
};

const FLAGS: Record<SpeakLang, string> = {
  "vi-VN": "🇻🇳",
  "en-US": "🇺🇸",
};

const RATE: Record<SpeakLang, number> = {
  "vi-VN": 0.85,
  "en-US": 0.8,
};
const PITCH = 1.1;

const isDev = process.env.NODE_ENV === "development";

/** Safe browser support check. Mirrors the requirements list. */
function isTTSSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    "SpeechSynthesisUtterance" in window
  );
}

/** Exact lang match → prefix match → null. */
function pickVoice(voices: SpeechSynthesisVoice[], lang: SpeakLang): SpeechSynthesisVoice | null {
  let v = voices.find((x) => x.lang === lang);
  if (!v) {
    const prefix = lang.split("-")[0];
    v = voices.find((x) => x.lang.startsWith(prefix));
  }
  return v ?? null;
}

export default function SpeakButton({
  text,
  lang,
  label,
  audioUrl,
  className = "",
  size = "md",
}: SpeakButtonProps) {
  const ownerId = useId();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  /** null = unknown (pre-mount); we render a normal button until we know. */
  const [supported, setSupported] = useState<boolean | null>(null);

  /* --------------------------------------------------------------------------
   * Capability check + voice loading. Voices on Chrome populate asynchronously,
   * so we listen for `voiceschanged` rather than relying on the first sync read.
   * ------------------------------------------------------------------------ */
  useEffect(() => {
    if (audioUrl) {
      setSupported(true);
      return;
    }
    if (!isTTSSupported()) {
      if (isDev) {
        console.warn("[SpeakButton] Web Speech API not supported in this browser.");
      }
      setSupported(false);
      return;
    }
    setSupported(true);

    if (isDev) {
      // Initial sync read — may be empty on Chrome until voiceschanged fires.
      const initial = window.speechSynthesis.getVoices();
      console.log(
        `%c[SpeakButton] Mount — voices on first read: ${initial.length}`,
        "color:#7C3AED;font-weight:bold",
        initial.map((v) => `${v.lang}:${v.name}`),
      );

      // Expose a manual test helper. Call __speakTest() in console to verify
      // that Web Speech API works at all on this machine, independent of React.
      const w = window as unknown as { __speakTest?: (text?: string, lang?: string) => void };
      if (!w.__speakTest) {
        w.__speakTest = (testText = "Hello, this is a test.", testLang = "en-US") => {
          const u = new SpeechSynthesisUtterance(testText);
          u.lang = testLang;
          u.rate = 0.9;
          u.pitch = 1.0;
          u.onstart = () => console.log("[__speakTest] onstart");
          u.onend = () => console.log("[__speakTest] onend");
          u.onerror = (ev) => console.error("[__speakTest] onerror:", ev.error);
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(u);
          console.log("[__speakTest] speak() called for:", testText, "lang:", testLang);
        };
        console.log(
          "%c[SpeakButton] Test helper installed: call __speakTest() or __speakTest('Tại sao mèo kêu gừ gừ?', 'vi-VN') in this console.",
          "color:#059669;font-weight:bold",
        );
      }
    }

    const onVoicesChanged = () => {
      if (isDev) {
        const list = window.speechSynthesis.getVoices();
        console.log(
          `%c[SpeakButton] voiceschanged — voices: ${list.length}`,
          "color:#7C3AED;font-weight:bold",
          list.map((v) => `${v.lang}:${v.name}`),
        );
      }
    };
    window.speechSynthesis.addEventListener("voiceschanged", onVoicesChanged);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", onVoicesChanged);
    };
  }, [audioUrl]);

  /* Stop ourselves whenever another button (or external code) takes over. */
  useEffect(() => {
    return subscribeActiveOwner((owner) => {
      if (owner !== ownerId) {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
          audioRef.current = null;
        }
        setIsPlaying(false);
      }
    });
  }, [ownerId]);

  /* Cleanup on unmount. */
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleStop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    stopSpeaking();
    utteranceRef.current = null;
    setIsPlaying(false);
  }, []);

  const handlePlay = useCallback(() => {
    if (isDev) {
      console.log(
        "%c[SpeakButton] >>> CLICK <<< handlePlay running",
        "color:#EA580C;font-weight:bold;font-size:14px",
        { lang, hasAudioUrl: !!audioUrl },
      );
    }

    /* MP3 path — unchanged. */
    if (audioUrl) {
      const el = new Audio(audioUrl);
      audioRef.current = el;
      el.onended = () => {
        if (audioRef.current === el) {
          audioRef.current = null;
          setActiveOwner(null);
          setIsPlaying(false);
        }
      };
      el.onerror = () => {
        if (isDev) console.error("[SpeakButton] HTMLAudio error for", audioUrl);
        audioRef.current = null;
        setActiveOwner(null);
        setIsPlaying(false);
      };
      stopSpeaking();
      setActiveOwner(ownerId);
      setIsPlaying(true);
      void el.play().catch((err) => {
        if (isDev) console.error("[SpeakButton] HTMLAudio.play() rejected:", err);
        audioRef.current = null;
        setActiveOwner(null);
        setIsPlaying(false);
      });
      return;
    }

    /* Web Speech API path. */
    if (!isTTSSupported()) {
      if (isDev) console.warn("[SpeakButton] Web Speech API not available at click time.");
      setSupported(false);
      return;
    }

    /* Always read voices live — useEffect populates them, but on the very first
     * click `voiceschanged` may not have fired yet. */
    const liveVoices = window.speechSynthesis.getVoices();
    const voice = pickVoice(liveVoices, lang);

    if (isDev) {
      console.log("[SpeakButton] text:", text);
      console.log("[SpeakButton] lang:", lang);
      console.log(
        `[SpeakButton] live voices: ${liveVoices.length}`,
        liveVoices.map((v) => `${v.lang}:${v.name}`),
      );
      console.log(
        "[SpeakButton] picked voice:",
        voice ? `${voice.lang} ${voice.name}` : "(none — relying on lang attribute)",
      );
      console.log("[SpeakButton] state before speak:", {
        speaking: window.speechSynthesis.speaking,
        pending: window.speechSynthesis.pending,
        paused: window.speechSynthesis.paused,
      });
      if (!voice && lang === "vi-VN") {
        console.warn(
          "[SpeakButton] No Vietnamese voice installed. Speaking with lang='vi-VN' anyway — quality will depend on the OS fallback. " +
            "On macOS, add a voice via System Settings → Accessibility → Spoken Content → System voices → Vietnamese.",
        );
      }
    }

    /* Defensive: Chrome can leave speechSynthesis in a paused state. */
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    /* Only cancel if something is actually playing — calling cancel() then
     * speak() in the same tick can cause Chrome to drop the new utterance. */
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }

    /* Build the utterance per spec. */
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = RATE[lang];
    utterance.pitch = PITCH;
    if (voice) utterance.voice = voice;

    utterance.onstart = () => {
      if (isDev) console.log("%c[SpeakButton] onstart", "color:#059669");
    };
    utterance.onend = () => {
      if (isDev) console.log("%c[SpeakButton] onend", "color:#059669");
      if (utteranceRef.current === utterance) utteranceRef.current = null;
      setActiveOwner(null);
      setIsPlaying(false);
    };
    utterance.onerror = (ev) => {
      const reason = ev.error || "";
      if (isDev) console.error("[SpeakButton] onerror:", reason);
      if (reason !== "interrupted" && reason !== "canceled") {
        setActiveOwner(null);
      }
      setIsPlaying(false);
    };

    utteranceRef.current = utterance;
    setActiveOwner(ownerId);
    setIsPlaying(true);

    /* Call speak() synchronously inside the user-gesture handler. */
    try {
      window.speechSynthesis.speak(utterance);
      if (isDev) {
        console.log("%c[SpeakButton] speak() called — state:", "color:#EA580C", {
          speaking: window.speechSynthesis.speaking,
          pending: window.speechSynthesis.pending,
          paused: window.speechSynthesis.paused,
        });
      }
    } catch (err) {
      if (isDev) console.error("[SpeakButton] speak() threw:", err);
      setActiveOwner(null);
      setIsPlaying(false);
    }
  }, [audioUrl, lang, ownerId, text]);

  const labels = STATE_LABELS[lang];
  const visibleLabel = label ?? labels.listen;
  const stopLabel = lang === "vi-VN" ? "Dừng" : "Stop";

  /* Sizing */
  const sizeClass =
    size === "sm"
      ? "px-2.5 py-1 text-xs gap-1 min-h-[32px]"
      : "px-3 py-2 text-sm gap-1.5 min-h-[40px]";
  const iconSize = size === "sm" ? "text-sm" : "text-base";

  /* Unsupported state — disabled button so it's still focusable + announced. */
  if (supported === false) {
    return (
      <button
        type="button"
        disabled
        className={`inline-flex items-center rounded-full bg-[#F3F4F6] text-[#9CA3AF] border border-[#E5E7EB] font-[family-name:var(--font-display)] font-semibold cursor-not-allowed ${sizeClass} ${className}`}
        aria-label={`${labels.unsupported} — ${lang === "vi-VN" ? "Tiếng Việt" : "English"}`}
        title={labels.unsupported}
      >
        <span className={iconSize} aria-hidden="true">🔇</span>
        <span>{labels.unsupported}</span>
      </button>
    );
  }

  if (isPlaying) {
    return (
      <button
        type="button"
        onClick={handleStop}
        className={`inline-flex items-center rounded-full bg-[#FEF3C7] text-[#9A3412] border border-[#FDBA74] font-[family-name:var(--font-display)] font-semibold transition-all duration-150 hover:bg-[#FED7AA] active:scale-95 motion-reduce:active:scale-100 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#FDBA74] focus-visible:outline-none ${sizeClass} ${className}`}
        aria-label={`${stopLabel} — ${lang === "vi-VN" ? "Tiếng Việt" : "English"}`}
        aria-pressed="true"
      >
        <span className={`${iconSize} animate-pulse motion-reduce:animate-none`} aria-hidden="true">
          ⏸
        </span>
        <span>{stopLabel}</span>
        <span aria-hidden="true">{FLAGS[lang]}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handlePlay}
      className={`inline-flex items-center rounded-full bg-white text-[#374151] border border-[#E5E7EB] font-[family-name:var(--font-display)] font-semibold transition-all duration-150 hover:bg-[#FFF7ED] hover:border-[#FDBA74] hover:text-[#9A3412] hover:shadow-sm active:scale-95 motion-reduce:active:scale-100 focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-[#FDBA74] focus-visible:outline-none ${sizeClass} ${className}`}
      aria-label={`${visibleLabel} — ${lang === "vi-VN" ? "Tiếng Việt" : "English"}`}
    >
      <span className={iconSize} aria-hidden="true">🔊</span>
      <span>{visibleLabel}</span>
      <span aria-hidden="true">{FLAGS[lang]}</span>
    </button>
  );
}
