# Audio Narration Guide: Vì Sao Nhỉ? / Why Why Kids

> This guide covers text-to-speech implementation, narration style, language handling, and the future pre-generated audio workflow.

---

## 1. MVP Approach: Web Speech API

### Why Web Speech API

| Factor | Decision |
|--------|----------|
| **Cost** | Free — built into browsers |
| **Vietnamese support** | Supported on Chrome, Edge, Safari (voice quality varies) |
| **English support** | Excellent across all browsers |
| **No backend needed** | Client-side only |
| **Fallback** | Graceful degradation if unavailable |

### Implementation

```typescript
// src/lib/audio.ts

export interface NarrationOptions {
  text: string;
  lang: "vi-VN" | "en-US";
  rate?: number;    // Speed: 0.1 to 10, default varies by language
  pitch?: number;   // Pitch: 0 to 2, default 1
  onEnd?: () => void;
  onError?: (error: Error) => void;
}

export function speak(options: NarrationOptions): SpeechSynthesisUtterance | null {
  if (!window.speechSynthesis) {
    options.onError?.(new Error("Speech synthesis not supported"));
    return null;
  }

  // Cancel any current speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(options.text);
  utterance.lang = options.lang;
  utterance.rate = options.rate ?? (options.lang === "vi-VN" ? 0.85 : 0.9);
  utterance.pitch = options.pitch ?? 1.0;
  utterance.onend = () => options.onEnd?.();
  utterance.onerror = (e) => options.onError?.(new Error(e.error));

  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking(): void {
  window.speechSynthesis?.cancel();
}

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
```

### Hook

```typescript
// src/hooks/useAudio.ts

import { useState, useCallback, useEffect } from "react";
import { speak, stopSpeaking, isSpeechSupported } from "@/lib/audio";

type AudioLang = "vi-VN" | "en-US";

export function useAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(isSpeechSupported());
  }, []);

  const play = useCallback((text: string, lang: AudioLang) => {
    setIsPlaying(true);
    speak({
      text,
      lang,
      onEnd: () => setIsPlaying(false),
      onError: () => setIsPlaying(false),
    });
  }, []);

  const stop = useCallback(() => {
    stopSpeaking();
    setIsPlaying(false);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  return { isPlaying, isSupported, play, stop };
}
```

---

## 2. Reading Speed Guidelines

### Vietnamese (vi-VN)

| Setting | Value | Reason |
|---------|-------|--------|
| Rate | 0.85 | Vietnamese tones need slower pace for clarity |
| Pitch | 1.0 | Natural pitch |
| Pause between sentences | Natural (built-in) | TTS handles pauses |

### English (en-US)

| Setting | Value | Reason |
|---------|-------|--------|
| Rate | 0.9 | Slightly slower than adult speed for child comprehension |
| Pitch | 1.0 | Natural pitch |
| Pause between sentences | Natural (built-in) | TTS handles pauses |

### Age Adjustments (Future Enhancement)

In a future update, allow parents to adjust speed:
- **Ages 4–6:** Rate 0.75 (slower for young listeners)
- **Ages 7–10:** Rate 0.9 (natural reading speed)

---

## 3. What Gets Narrated

### Auto-narrate (when user presses play):

| Content Section | Narrated? | Notes |
|-----------------|-----------|-------|
| Question title | ✅ Yes | Read the question aloud |
| Explanation | ✅ Yes | Main content — most important |
| Story/analogy | ✅ Yes | Read after explanation |
| Vocabulary words | ✅ Yes | Read word + definition |
| Experiment steps | ✅ Yes | Read each step |
| Fun fact | ✅ Yes | Read at the end |
| Quiz questions | ❌ No | Child reads quiz themselves (interactive) |
| UI labels | ❌ No | Not narrated — screen readers handle this |

### Narration Order

When the user presses the main "Read Aloud" button on a question page:

1. Read the question title
2. Brief pause (500ms)
3. Read the explanation
4. Brief pause (500ms)
5. Read the story/analogy
6. Brief pause (500ms)
7. Read the fun fact
8. Stop

Vocabulary and experiment steps have separate "read" buttons within their sections.

---

## 4. Bilingual Narration Behavior

### Language Mode: Vietnamese

- Narrate in Vietnamese only.
- Use `vi-VN` voice.

### Language Mode: English

- Narrate in English only.
- Use `en-US` voice.

### Language Mode: Bilingual

- Narrate in Vietnamese first, then English.
- Insert a 1-second pause between languages.
- Visual indicator shows which language is currently being read.

```typescript
async function narrateBilingual(contentVi: string, contentEn: string) {
  await speakAsync(contentVi, "vi-VN");
  await delay(1000);
  await speakAsync(contentEn, "en-US");
}
```

---

## 5. UI Components

### NarrationButton

```
┌─────────────────────────┐
│  🔊  Nghe / Listen      │  ← Default state
└─────────────────────────┘

┌─────────────────────────┐
│  ⏸  Dừng / Pause        │  ← Playing state
└─────────────────────────┘

┌─────────────────────────┐
│  🔇  Không hỗ trợ       │  ← Not supported (disabled)
│      Not supported       │
└─────────────────────────┘
```

- Large touch target (minimum 48x48px).
- Clear play/pause toggle.
- Visible on every question page.
- Positioned near the question title.
- Shows language being read when in bilingual mode.

### Section-Level Read Buttons

Smaller "🔊" icon buttons next to:
- Each vocabulary word
- The experiment section
- The fun fact

These read only that specific section's content.

---

## 6. Browser Compatibility

### Vietnamese Voice Availability

| Browser | Vietnamese TTS | Quality |
|---------|---------------|---------|
| Chrome (Desktop) | ✅ Yes | Good (Google voices) |
| Chrome (Android) | ✅ Yes | Good |
| Safari (macOS) | ✅ Yes | Good (Apple voices) |
| Safari (iOS) | ✅ Yes | Good |
| Firefox | ⚠️ Limited | May not have Vietnamese voice |
| Edge | ✅ Yes | Good (Microsoft voices) |

### Fallback Strategy

```typescript
function getVoiceForLang(lang: "vi-VN" | "en-US"): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();

  // Try exact match first
  let voice = voices.find(v => v.lang === lang);

  // Try prefix match (e.g., "vi" for Vietnamese)
  if (!voice) {
    const prefix = lang.split("-")[0];
    voice = voices.find(v => v.lang.startsWith(prefix));
  }

  return voice ?? null;
}
```

If no Vietnamese voice is found:
1. Show a message: "Vietnamese narration is not available on this browser. Try Chrome or Safari."
2. Offer English narration as fallback.
3. Do not silently fail — always inform the user.

---

## 7. Known Issues & Workarounds

### Issue: `speechSynthesis.getVoices()` Returns Empty Array

**Problem:** On some browsers, voices load asynchronously.

**Solution:**
```typescript
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
  });
}
```

### Issue: Speech Stops After ~15 Seconds on Some Browsers

**Problem:** Some browsers pause speech synthesis after a timeout.

**Solution:** Split long text into chunks and queue them:
```typescript
function splitIntoChunks(text: string, maxLength = 200): string[] {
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
  if (current) chunks.push(current.trim());
  return chunks;
}
```

### Issue: iOS Safari Requires User Gesture to Start Speech

**Problem:** iOS blocks `speechSynthesis.speak()` unless triggered by a user interaction.

**Solution:** Ensure all narration is triggered by button clicks (never auto-play). This is already our design — narration only starts when the user presses the play button.

---

## 8. Future: Pre-Generated MP3 Workflow (Phase 5+)

### When to Switch from Web Speech API to MP3

Switch when:
- Content is finalized and stable (not changing frequently).
- A professional narrator or high-quality TTS service is available.
- Consistent voice quality across browsers is required.

### MP3 Generation Pipeline

```
1. Export text from data files → text-for-narration.json
2. Generate audio:
   - Option A: Professional Vietnamese/English narrator (best quality)
   - Option B: Google Cloud TTS API (good quality, cost per character)
   - Option C: Edge TTS (free, good quality, Microsoft voices)
3. Review audio for pronunciation, speed, and tone
4. Save to public/audio/{language}/{question-id}.mp3
5. Update question data to reference the MP3 path
```

### MP3 File Naming Convention

```
public/audio/
├── vi/
│   ├── q-animals-001-explanation.mp3
│   ├── q-animals-001-story.mp3
│   ├── q-animals-001-vocab.mp3
│   └── ...
└── en/
    ├── q-animals-001-explanation.mp3
    ├── q-animals-001-story.mp3
    ├── q-animals-001-vocab.mp3
    └── ...
```

Pattern: `q-{topic}-{number}-{section}.mp3`

### Audio Player Component (MP3)

```typescript
// Future: src/components/audio/AudioPlayer.tsx
interface AudioPlayerProps {
  src: string;           // MP3 file path
  label: string;         // Accessible label
  autoPlay?: boolean;    // Never true for children
}
```

Features:
- Play/pause button
- Progress bar (visual only, not interactive for young children)
- Playback speed control (for parent/teacher use)
- No autoplay — always user-initiated

### Hybrid Approach

During transition, support both:
```typescript
function narrateContent(questionId: string, section: string, lang: "vi" | "en") {
  const mp3Path = `/audio/${lang}/q-${questionId}-${section}.mp3`;

  // Try MP3 first
  if (audioFileExists(mp3Path)) {
    return playMP3(mp3Path);
  }

  // Fallback to Web Speech API
  const text = getTextForNarration(questionId, section, lang);
  return speak({ text, lang: lang === "vi" ? "vi-VN" : "en-US" });
}
```

---

## 9. Audio Content Guidelines

### What Makes Good Narration

- **Warm, friendly tone.** Like a kind teacher or parent reading aloud.
- **Clear pronunciation.** Especially important for Vietnamese tones.
- **Moderate pace.** Slightly slower than normal adult speech.
- **Natural pauses.** Between sentences and sections.
- **Enthusiasm without shouting.** Express wonder: "Wow!" "Thật tuyệt!"

### Vietnamese-Specific Audio Notes

- Vietnamese is a tonal language — incorrect tones change meaning.
- Web Speech API handles tones reasonably well on Chrome/Safari.
- For pre-generated audio, a native Vietnamese speaker must review pronunciation.
- Pay attention to regional variations: Northern (Hà Nội) vs. Southern (Sài Gòn) pronunciation. Pick one and be consistent. **Recommendation: Northern Vietnamese** (standard broadcast pronunciation).

### Text Preparation for TTS

Before sending text to TTS, clean it:
```typescript
function prepareForTTS(text: string): string {
  return text
    .replace(/\[.*?\]/g, "")          // Remove markdown-style brackets
    .replace(/\(.*?\)/g, "")          // Remove parenthetical notes
    .replace(/[#*_~`]/g, "")          // Remove markdown formatting
    .replace(/\s+/g, " ")             // Normalize whitespace
    .trim();
}
```

---

## 10. Accessibility Considerations

- Narration button must have `aria-label="Read aloud"` / `aria-label="Nghe"`.
- Playing state: `aria-label="Stop reading"` / `aria-label="Dừng nghe"`.
- Narration must not conflict with screen readers — if a screen reader is active, the narration button should still work but the user controls both independently.
- Never auto-play audio. Always require a user gesture.
- Provide visual text alongside all narrated content (audio is supplementary, not the only way to access content).
