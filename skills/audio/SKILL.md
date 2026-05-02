# Skill: Audio Narration — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when implementing narration, Web Speech API, audio fallback, and future MP3 support.

---

## When to Use This Skill

- Implementing the `NarrationButton` component.
- Writing `src/lib/audio.ts` (Web Speech API wrapper).
- Writing `src/hooks/useAudio.ts` (React audio hook).
- Debugging TTS issues on specific browsers.
- Adding per-section read-aloud buttons.
- Implementing bilingual narration flow (Vietnamese first, then English).
- Planning the future MP3 pre-generation pipeline.
- Handling TTS edge cases (no Vietnamese voice, long text timeout, iOS gesture requirement).

---

## Project-Specific Rules

### 1. MVP Uses Web Speech API Only

- No paid TTS APIs (Google Cloud TTS, Amazon Polly, etc.).
- No pre-generated audio files in MVP.
- The `SpeechSynthesis` browser API is the only audio source.
- If the browser doesn't support it, show a message — don't silently fail.

### 2. Reading Speed Settings

| Language | Rate | Pitch | Reason |
|----------|------|-------|--------|
| Vietnamese (`vi-VN`) | 0.85 | 1.0 | Tonal language needs slower pace for clarity |
| English (`en-US`) | 0.9 | 1.0 | Slightly slower than adult speed for child comprehension |

These values go in `src/lib/audio.ts` as defaults. Do not let children change them. Future: parents can adjust via settings.

### 3. What Gets Narrated

| Section | Narrated via main button? | Has own read button? |
|---------|--------------------------|---------------------|
| Question title | ✅ Yes (first) | No |
| Explanation | ✅ Yes (second) | No |
| Story/analogy | ✅ Yes (third) | No |
| Fun fact | ✅ Yes (fourth) | No |
| Vocabulary words | ❌ No | ✅ Yes (per word) |
| Experiment steps | ❌ No | ✅ Yes (whole section) |
| Quiz questions | ❌ No | No |
| UI labels | ❌ No | No |

### 4. Bilingual Narration Order

- **Vietnamese mode:** Read Vietnamese only.
- **English mode:** Read English only.
- **Bilingual mode:** Read Vietnamese → 1 second pause → Read English.

### 5. Never Autoplay

Audio must always be initiated by a user gesture (button click). Never auto-play on page load. This is both a child-safety rule and a browser requirement (iOS blocks autoplay).

---

## Do and Don't Rules

### Do

- ✅ Cancel any running speech when the user navigates away (`useEffect` cleanup).
- ✅ Cancel any running speech when the user presses stop.
- ✅ Cancel previous speech before starting new speech.
- ✅ Handle async voice loading with `onvoiceschanged`.
- ✅ Split long text into chunks of ~200 characters at sentence boundaries.
- ✅ Clean text before sending to TTS (remove markdown, brackets, parentheticals).
- ✅ Show a visible playing/paused state on the button.
- ✅ Show a message when Vietnamese TTS is unavailable on the current browser.
- ✅ Test on Chrome, Safari (desktop + iOS), and Edge.
- ✅ Use `aria-label` on the narration button ("Read aloud" / "Nghe").

### Don't

- ❌ Use `SpeechSynthesis` on the server side — it's a browser API, client-only.
- ❌ Forget `"use client"` on any component that uses audio.
- ❌ Assume `getVoices()` returns results synchronously — it doesn't on some browsers.
- ❌ Play audio over screen reader output — let the user control both independently.
- ❌ Use `alert()` or `confirm()` for audio errors — show inline messages.
- ❌ Cache `SpeechSynthesisUtterance` objects — create new ones each time.
- ❌ Add background music or sound effects in MVP.
- ❌ Use third-party audio libraries — vanilla Web Speech API is sufficient.

---

## Implementation Checklist

### Core Audio System

- [ ] `src/lib/audio.ts` exports: `speak()`, `stopSpeaking()`, `isSpeechSupported()`, `getVoiceForLang()`, `loadVoices()`, `splitIntoChunks()`, `prepareForTTS()`.
- [ ] `src/hooks/useAudio.ts` exports: `useAudio()` with `isPlaying`, `isSupported`, `play()`, `stop()`.
- [ ] Speech is cancelled on component unmount (cleanup in `useEffect`).
- [ ] Speech is cancelled before starting a new utterance.
- [ ] Long text (>200 chars) is split at sentence boundaries and queued.

### NarrationButton Component

- [ ] Located at `src/components/audio/NarrationButton.tsx`.
- [ ] Shows 🔊 "Nghe / Listen" when stopped.
- [ ] Shows ⏸ "Dừng / Pause" when playing.
- [ ] Shows 🔇 "Không hỗ trợ / Not supported" when TTS unavailable (disabled state).
- [ ] Minimum touch target: 48x48px.
- [ ] Has `aria-label` that changes with state.
- [ ] Uses `"use client"` directive.

### Bilingual Narration

- [ ] In `vi` mode: calls `speak()` with `lang: "vi-VN"`.
- [ ] In `en` mode: calls `speak()` with `lang: "en-US"`.
- [ ] In `bilingual` mode: calls `speak()` for Vietnamese, waits 1 second, then calls `speak()` for English.
- [ ] If Vietnamese voice unavailable in bilingual mode: skip Vietnamese, show message, play English only.

### Browser Compatibility

- [ ] Tested on Chrome desktop — both languages work.
- [ ] Tested on Chrome Android — both languages work.
- [ ] Tested on Safari macOS — both languages work.
- [ ] Tested on Safari iOS — audio triggered by button click works.
- [ ] Tested on Firefox — show fallback message if Vietnamese not available.
- [ ] Tested on Edge — both languages work.

---

## Code Reference

### Speak Function

```typescript
// src/lib/audio.ts

export interface NarrationOptions {
  text: string;
  lang: "vi-VN" | "en-US";
  rate?: number;
  pitch?: number;
  onEnd?: () => void;
  onError?: (error: Error) => void;
}

export function speak(options: NarrationOptions): SpeechSynthesisUtterance | null {
  if (!window.speechSynthesis) {
    options.onError?.(new Error("Speech synthesis not supported"));
    return null;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(options.text);
  utterance.lang = options.lang;
  utterance.rate = options.rate ?? (options.lang === "vi-VN" ? 0.85 : 0.9);
  utterance.pitch = options.pitch ?? 1.0;

  // Try to use a specific voice for the language
  const voice = getVoiceForLang(options.lang);
  if (voice) utterance.voice = voice;

  utterance.onend = () => options.onEnd?.();
  utterance.onerror = (e) => options.onError?.(new Error(e.error));

  window.speechSynthesis.speak(utterance);
  return utterance;
}
```

### Text Preparation

```typescript
export function prepareForTTS(text: string): string {
  return text
    .replace(/\[.*?\]/g, "")          // Remove markdown brackets
    .replace(/\(.*?\)/g, "")          // Remove parenthetical notes
    .replace(/[#*_~`]/g, "")          // Remove markdown formatting
    .replace(/\s+/g, " ")             // Normalize whitespace
    .replace(/\n/g, ". ")             // Convert newlines to pauses
    .trim();
}
```

### Long Text Chunking

```typescript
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
```

### Voice Selection

```typescript
export function getVoiceForLang(lang: "vi-VN" | "en-US"): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();

  // Try exact match
  let voice = voices.find(v => v.lang === lang);

  // Try prefix match
  if (!voice) {
    const prefix = lang.split("-")[0];
    voice = voices.find(v => v.lang.startsWith(prefix));
  }

  return voice ?? null;
}

// Async voice loading (voices may not be available immediately)
export function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      resolve(window.speechSynthesis.getVoices());
    };
    // Timeout fallback — some browsers never fire onvoiceschanged
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 1000);
  });
}
```

---

## Known Issues & Fixes

### Issue 1: Speech stops after ~15 seconds (Chrome)

**Cause:** Chrome pauses `SpeechSynthesis` after a timeout on long utterances.
**Fix:** Split text into chunks using `splitIntoChunks()` and queue them sequentially.

### Issue 2: `getVoices()` returns empty array

**Cause:** Voices load asynchronously on some browsers.
**Fix:** Use `loadVoices()` with `onvoiceschanged` listener and a timeout fallback.

### Issue 3: iOS Safari requires user gesture

**Cause:** iOS blocks `speechSynthesis.speak()` unless called from a user-initiated event handler.
**Fix:** All narration is triggered by button clicks. Never call `speak()` from `useEffect`, `setTimeout`, or other non-gesture contexts.

### Issue 4: No Vietnamese voice on Firefox

**Cause:** Firefox relies on OS voices, and Vietnamese voices may not be installed.
**Fix:** Detect missing Vietnamese voice, show a user-friendly message: "Vietnamese narration is not available in this browser. Try Chrome or Safari for the best experience."

### Issue 5: Speech continues after navigation

**Cause:** `SpeechSynthesis` is global — navigating away doesn't cancel it.
**Fix:** Call `window.speechSynthesis.cancel()` in the `useEffect` cleanup function of the audio hook.

---

## Future: MP3 Pipeline (Phase 5+)

### When to Add MP3 Support

Add when:
- Content is stable (not changing frequently).
- Consistent voice quality across all browsers is required.
- A professional narrator or high-quality TTS service becomes available.

### File Structure

```
public/audio/
├── vi/
│   ├── q-animals-001-explanation.mp3
│   ├── q-animals-001-story.mp3
│   └── ...
└── en/
    ├── q-animals-001-explanation.mp3
    ├── q-animals-001-story.mp3
    └── ...
```

### Hybrid Approach

```typescript
function narrateSection(questionId: string, section: string, lang: "vi" | "en") {
  const mp3Path = `/audio/${lang}/q-${questionId}-${section}.mp3`;

  // Try MP3 first (higher quality)
  if (audioFileExists(mp3Path)) {
    return playMP3(mp3Path);
  }

  // Fallback to Web Speech API
  const text = getTextForNarration(questionId, section, lang);
  return speak({ text, lang: lang === "vi" ? "vi-VN" : "en-US" });
}
```

---

## Common Mistakes to Avoid

1. **Calling `speak()` on the server.** `window.speechSynthesis` doesn't exist on the server. Always check `typeof window !== "undefined"` and use `"use client"`.

2. **Not cancelling previous speech.** If a user rapidly clicks play on different sections, speeches overlap. Always call `cancel()` before `speak()`.

3. **Hardcoding the voice.** Don't assume a specific voice name exists. Use `getVoiceForLang()` which falls back gracefully.

4. **Sending raw markdown to TTS.** The TTS will literally read "asterisk asterisk bold text asterisk asterisk." Always run `prepareForTTS()` first.

5. **Not splitting long text.** Text over ~200 characters will likely get cut off on Chrome. Always split.

6. **Forgetting cleanup.** If the component unmounts while speech is playing, it continues in the background. Always cancel in `useEffect` return.

7. **Using `onEnd` to chain speeches without checking cancellation.** If the user pressed stop, the `onEnd` callback shouldn't start the next chunk. Check a ref flag.

8. **Testing only on Chrome.** Chrome has the best TTS support. Safari, Firefox, and mobile browsers behave differently. Test all.
