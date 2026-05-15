# Current Project Status — Vì Sao Nhỉ? / Why Why Kids

> Last updated: 2026-05-13 (Phase 9 added)

---

## Completed Phases

### Phase 0: Project Setup & Documentation ✅

All 10 documentation files created. `CLAUDE.md` operating guide established.

### Phase 1: Project Init & Homepage ✅

- Next.js 14+ App Router with TypeScript strict mode
- Tailwind CSS with custom theme (Quicksand + Nunito fonts, kid-friendly spacing/radii)
- 8 topics with seed data, 28 total published questions across all topics
- Homepage with `TopicGrid`, `DailyQuestionCard`, `Header`, `Footer`
- Data access layer in `src/lib/content.ts`
- Placeholder SVG illustrations for all topics

### Phase 2: Topic Pages & Question Pages ✅

- Topic detail pages at `/topic/[slug]` with `generateStaticParams()`
- Question detail pages at `/question/[id]` with full content sections
- Explanation, story, vocabulary, experiment, fun fact blocks
- Breadcrumb navigation

### Phase 3: Interactive Quiz ✅

- **Component:** `src/components/quiz/QuizCard.tsx` — reusable client component
- Supports `QuizQuestion` data structure (from `src/types/quiz.ts`)
- Language mode support: vi, en, bilingual
- Option selection with visual feedback:
  - Correct: green highlight + scale(1.05) glow animation (400ms)
  - Wrong: red highlight + subtle 2px shake animation (300ms)
- Post-answer feedback:
  - Correct: "Giỏi quá!" / "Great job!"
  - Wrong: "Gần đúng rồi!" / "Almost there!" (never "Wrong!")
  - Learned message: "Giỏi quá! Con vừa học thêm một điều mới." / "Great job! You just learned something new."
  - Explanation shown in current language mode
- Retry button: "🔄 Thử lại" / "🔄 Try again"
- Animations respect `prefers-reduced-motion`
- `focus-visible` ring on all interactive buttons
- `aria-live="polite"` on feedback region
- Integrated into `QuestionContent.tsx` → rendered on every question detail page that has quiz data

### Phase 4: Local Search UI ✅

- **Component:** `src/components/SearchBox.tsx` — client component on homepage
- Uses existing `searchQuestions()` from `src/lib/content.ts`
- Searches across: question text (vi+en), explanation, fun facts, vocabulary words, tags, topic names
- Client-side only — all data bundled statically, no API calls
- Minimum 2 characters before searching
- Results shown as linked cards with topic badges and explanation previews
- Empty state: "Chưa tìm thấy câu hỏi phù hợp. Con thử hỏi cách khác nhé!" / "No matching question yet. Try another question!"
- Clear button (✕) to reset search
- Integrated on homepage between `HomeWelcome` and `DailyQuestionCard`

### Phase 5: Daily Question Page & Learning Habit UI ✅

- **Route:** `src/app/daily/page.tsx` — new page at `/daily`
- **Component:** `src/components/daily/DailyContent.tsx` — client component

#### Route added

| Route | Type | Description |
|-------|------|-------------|
| `/daily` | Static (○) | Daily question page with streak and explore sections |

#### Components added or reused

| Component | Status | Location |
|-----------|--------|----------|
| `DailyContent.tsx` | **New** | `src/components/daily/DailyContent.tsx` |
| `Header.tsx` | **Updated** | Added 📅 daily link in nav |
| `DailyQuestionCard.tsx` | **Updated** | Added "Trang hôm nay · Daily page" secondary link |
| `content.ts` | **Updated** | Added `getRelatedQuestions()` helper |

#### How daily question selection works

1. **Primary:** `getDailyQuestion()` in `src/lib/content.ts` looks up today's date (YYYY-MM-DD) in `src/data/daily-questions.ts` — a hand-curated list of 28 date-to-questionId mappings (2026-05-01 through 2026-05-28).
2. **Fallback:** If today's date has no mapping, it calculates `dayOfYear % totalPublishedQuestions` to deterministically pick a question. This ensures the same question is shown all day regardless of page reloads.
3. **Related questions:** `getRelatedQuestions(questionId, 3)` returns up to 3 other published questions from the same topic for the "Explore more" section.

#### Page features

- 🔥 **Streak mockup** — "3 ngày tò mò liên tiếp" / "3 curious days in a row"
- ⭐ **Weekly curiosity tracker** — 7 day bubbles (T2–CN / Mon–Sun), 3 shown as completed
- 📅 **Today's question** — with topic badge, difficulty badge (Dễ/Easy, Trung bình/Medium, Khó/Hard), age range badge
- Bilingual question text + answer preview (line-clamped to 3 lines)
- CTA button: "Đọc câu trả lời · Read the answer" → links to full question detail page
- 🧭 **Explore more** — 3 related questions from the same topic
- "← Quay về trang chủ · Back to home" link at bottom
- 📅 icon added to global Header for quick access from any page

#### Known limitations

- **Streak is a static mockup** — always shows "3 days." No real tracking, no `localStorage`, no database. Will need Supabase (Phase 7) for real persistence.
- **Weekly tracker is static** — always shows Mon–Wed completed. Same limitation as streak.
- **No "yesterday's question" or "tomorrow's preview"** — only today's question is shown.
- **Daily question list only covers 28 days** (May 2026). After that, the fallback day-of-year cycling takes over. More entries should be added periodically.
- **No real user accounts** — streak/tracker are decorative mockups.

### Phase 6: Parent Dashboard ✅

- **Route:** `src/app/parents/page.tsx` at `/parents` (static)
- **Component:** `src/components/parents/ParentDashboard.tsx` (client component)
- 4 mock stat cards (questions learned, quizzes completed, favorite topic, new words)
- Static 7-day learning summary with bar chart
- Suggested offline activity (leaf observation prompt — bilingual)
- Parent trust section: 4 items (curated content, child-safe explanations, bilingual learning, no open-ended AI chat)
- CTA → `/daily`
- Link to `/parents` added in `Header` (👨‍👩‍👧 icon, every page) and `Footer`
- All numbers are local constants — no Supabase, no login, no real tracking

### Phase 7: Audio Narration & Illustrations ✅

#### Audio system

- **Library:** `src/lib/audio.ts` — Web Speech API wrapper. Exports: `speak()`, `stopSpeaking()`, `isSpeechSupported()`, `getVoiceForLang()`, `loadVoices()`, `prepareForTTS()`, `splitIntoChunks()`, plus a tiny `subscribeActiveOwner` / `setActiveOwner` pub/sub so multiple buttons stay in sync.
- **Component:** `src/components/SpeakButton.tsx` — client component with props `text`, `lang`, `label?`, `audioUrl?`, `size?`.
  - If `audioUrl` is provided, plays the MP3 via `HTMLAudioElement`.
  - Otherwise falls back to `window.speechSynthesis`.
  - Cancels any active speech/audio before starting (only one plays at a time, even across buttons).
  - Visible state: 🔊 idle → ⏸ playing (turns into a stop button) → 🔇 unsupported (gentle disabled state).
  - Child-friendly voice settings: vi-VN rate `0.85`, en-US rate `0.8`, pitch `1.1`.
  - Long text auto-chunked at sentence boundaries (~200 char) to avoid Chrome's 15-second cutoff.
  - Stops on unmount and respects `prefers-reduced-motion` for the playing pulse.
- **Bilingual handling:** Parents render 1 or 2 buttons via `showVi` / `showEn`. Vietnamese mode shows only the vi button; English mode shows only the en button; bilingual mode shows both side by side. The component never auto-plays.
- **MP3 placeholder:** Currently no MP3s are shipped. The `Question` type now accepts `audioVi`, `audioEn`, `storyAudioVi`, `storyAudioEn` (string URLs). When set, `SpeakButton` will play them; until then, every button uses the free Web Speech API fallback.

#### Illustration system

- **Component:** `src/components/IllustrationCard.tsx` — client component, accepts `question`, `topic`, `variant: "hero" | "compact"`, `priority?`.
  - If `question.imageUrl` is set, renders via `next/image` with bilingual `alt` from `imageAltVi` / `imageAltEn` (or falls back to `illustration.alt`).
  - Otherwise renders a polished CSS placeholder: soft gradient from the topic's `backgroundColor` to white, large topic emoji on a circular pill, two large + two small decorative blobs in the topic accent color, the topic name in the topic color, and a "✨ Hình minh hoạ sắp có / Illustration coming soon" footer line.
  - No external image services. No AI generation. Pure CSS + `next/image` for the real-image branch.
- **Type:** `src/types/question.ts` extended with optional `imageUrl`, `imageAltVi`, `imageAltEn`, `imagePrompt` (forward-compatible with future AI image work).

#### Where audio + illustration are wired in

| Surface | Audio | Illustration |
|---------|-------|-------------|
| Question detail (`/question/[id]`) | Question title, explanation, story, fun fact, every vocabulary word, quiz explanation | Hero CSS placeholder above content |
| Daily page (`/daily`) | Today's question (compact buttons under question text) | Hero CSS placeholder inside the today's-question card |
| Topic cards / question lists | — | Not added (would clutter the UI) |
| Parent dashboard | — | — |

#### Known limitations

- **Audio currently uses the free browser Web Speech API.** Voice quality varies across browsers. Vietnamese voice may be missing on Firefox — the button shows "🔇 Không hỗ trợ" in that case.
- **Real MP3 narration is a future phase.** The data model is ready (`audioVi`, `audioEn`, `storyAudioVi`, `storyAudioEn`) — drop files into `public/audio/{vi,en}/...mp3`, point the data at them, and the same `SpeakButton` will use them automatically.
- **Real AI illustrations are a future phase.** All questions render the CSS placeholder until `imageUrl` is set. AI image generation is intentionally out of scope for the MVP.
- **No autoplay.** Audio always requires a button click (browser policy + child-safety rule).

### Phase 9: Local Source-Based QA Foundation ✅

A first, fully local version of the "Ask a Question" feature that grounds every answer in a small library of approved children's books — no AI, no API calls, no database, no PDF upload yet.

#### Routes added

| Route | Type | Description |
|-------|------|-------------|
| `/ask` | Static (○) | Child-friendly Ask page ("Hỏi Cú Con · Ask WhyBot") |

#### Files added or updated

| File | Status | Purpose |
|------|--------|---------|
| `src/types/source.ts` | **New** | `SourceDocument`, `SourceChunk`, `SourceSearchResult`, `SourceAnswer` + supporting types |
| `src/data/sourceDocuments.ts` | **New** | 3 mock approved documents (science basics, animals & nature, feelings & daily life) |
| `src/data/sourceChunks.ts` | **New** | 40 approved, short, child-safe chunks across all 8 topics, balanced vi/en |
| `src/lib/searchKnowledge.ts` | **New** | Local keyword search with Vietnamese diacritic normalization + stopword filtering |
| `src/lib/sourceAnswer.ts` | **New** | Deterministic answer builder — never invents facts, falls back gracefully |
| `src/app/ask/page.tsx` | **New** | Server page that hosts the Ask UI |
| `src/components/ask/AskContent.tsx` | **New** | Client component — input, topic chips, answer, references, safety notice |
| `src/components/layout/Header.tsx` | **Updated** | Added 🦉 link to `/ask` |

#### How local source search works

1. **Normalize the query.** `normalizeForSearch()` lowercases, runs Unicode NFD, strips combining marks (Vietnamese tones), and folds `đ → d`. So `"Tại sao trời mưa?"` becomes `"tai sao troi mua?"`. The same normalization is applied to chunk text, keywords, topic slug, and document title.
2. **Tokenize.** The normalized query is split on non-alphanumerics, tokens shorter than 2 chars are dropped, and a tiny shared vi+en stopword list filters out very common words (`la, co, the, is, a, what, why, of, …`).
3. **Score each approved chunk.**  Only chunks with `safetyStatus === "approved"` participate. For every query token: +3 if it matches a normalized keyword exactly or as a substring, +2 if it appears in the normalized text, +2 if it matches the topic slug, +1 if it appears in the document title. Topic and language filters are applied at this stage.
4. **Rank.** Sort by score desc, then by number of matched tokens desc, then by chunk id (stable, deterministic). Return top `limit` (default 5).
5. **Build the answer.** `buildSourceBasedAnswer()` checks the top score against a confidence threshold (`MIN_TOP_SCORE = 3`). It picks up to 2 chunks per requested language, joins them verbatim, and prefixes a short "based on the app's approved library" intro line. Bilingual mode tries to assemble both vi and en bodies independently.

No external API is called. No `fetch()`. No model. Search is synchronous, runs entirely in the browser, and operates on data that is bundled at build time.

#### What happens when no source is found

The Ask page uses two layers of "no answer" protection:

- **Threshold fallback.** If the top result's score is below `MIN_TOP_SCORE`, `buildSourceBasedAnswer()` returns `hasAnswer: false` and sets the fallback message for the requested language(s):
  - VI: *"Câu hỏi này thú vị quá! Hiện thư viện của mình chưa có câu trả lời chắc chắn."*
  - EN: *"That is a great question! Our library does not have a reliable answer yet."*
- **Per-language fallback.** Even when results are confident overall, if there are no chunks in the user's language, that language's body individually shows the fallback rather than inventing a translation. The answer builder never paraphrases or invents — chunk text is used verbatim.

The card style also changes: confident answers get the warm yellow "WhyBot says" card; fallbacks get a neutral dashed card with a "WhyBot is thinking…" label, so children and parents can both tell at a glance that the library doesn't yet cover that question.

#### Safety guarantees in this phase

- ✅ No AI chat — no OpenAI / Claude / Gemini call, no model anywhere.
- ✅ No PDF upload UI — `fileName` / `fileUrl` are inert string fields.
- ✅ No Supabase — chunks live in `src/data/` as typed TypeScript.
- ✅ No vector database — pure keyword scoring.
- ✅ Children never see the document titles, file names, or page numbers in the primary answer area; they appear only inside a collapsed "For parents" details block.
- ✅ Every searchable chunk is `safetyStatus: "approved"`. Pending/rejected chunks (when later added) are silently skipped.
- ✅ The UI explicitly tells the child + parent that WhyBot only answers from the approved library, both in the subheader and in a green safety notice at the bottom of the page.

#### Known limitations

- **Keyword search only.** "Why do dogs bark?" doesn't match a chunk about cats even if cats and dogs share keywords like "pet". This is intentional for now — semantic / vector search is deferred until Phase 10+.
- **No translation.** If a piece of knowledge has a vi chunk but no en chunk, en mode users see the fallback for that question. Adding parallel chunks is the editorial fix.
- **No real PDF ingestion.** Source documents are hand-curated TypeScript objects. Real upload + chunking is Phase 10+ work and will require Supabase.
- **No persistence.** The Ask page does not remember past questions. No history, no analytics.

---

## Current File Tree (key files)

```
src/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── globals.css                 # Global styles + quiz animations
│   ├── layout.tsx                  # Root layout
│   ├── ask/
│   │   └── page.tsx                # Ask page (source-based QA) ← NEW (Phase 9)
│   ├── daily/
│   │   └── page.tsx                # Daily question page
│   ├── question/
│   │   └── [id]/page.tsx           # Question detail page
│   └── topic/
│       └── [slug]/page.tsx         # Topic listing page
├── components/
│   ├── ask/
│   │   └── AskContent.tsx          # Ask page client component ← NEW (Phase 9)
│   ├── daily/
│   │   └── DailyContent.tsx        # Daily page client component
│   ├── home/
│   │   ├── HomeWelcome.tsx
│   │   └── HomeTopicHeading.tsx
│   ├── language/
│   │   ├── BilingualText.tsx
│   │   └── LanguageToggle.tsx
│   ├── layout/
│   │   ├── Header.tsx              # Updated — added 📅 link
│   │   └── Footer.tsx
│   ├── question/
│   │   ├── DailyQuestionCard.tsx   # Updated — added /daily link
│   │   └── QuestionContent.tsx
│   ├── quiz/
│   │   └── QuizCard.tsx            # Interactive quiz component
│   ├── topic/
│   │   └── TopicGrid.tsx
│   └── SearchBox.tsx               # Client-side search
├── context/
│   └── LanguageContext.tsx          # vi / en / bilingual mode
├── data/
│   ├── daily-questions.ts          # 28 date→questionId mappings
│   ├── topics.ts                   # 8 topics
│   ├── sourceDocuments.ts          # 3 mock approved docs ← NEW (Phase 9)
│   ├── sourceChunks.ts             # 40 approved chunks ← NEW (Phase 9)
│   └── questions/                  # 8 topic files, ~28 questions total
├── lib/
│   ├── content.ts                  # Data access: get*, search, getRelatedQuestions
│   ├── audio.ts                    # Web Speech API wrapper
│   ├── searchKnowledge.ts          # Local keyword search ← NEW (Phase 9)
│   └── sourceAnswer.ts             # Deterministic answer builder ← NEW (Phase 9)
└── types/
    ├── common.ts                   # BilingualText, LanguageMode, etc.
    ├── daily-question.ts
    ├── question.ts
    ├── quiz.ts
    ├── source.ts                   # SourceDocument/Chunk/Result/Answer ← NEW (Phase 9)
    └── topic.ts
```

---

## Build Status

✅ `npm run build` passes — **43 static pages** generated, 0 errors.

| Route | Count |
|-------|-------|
| `/` (homepage) | 1 |
| `/ask` | 1 |
| `/daily` | 1 |
| `/parents` | 1 |
| `/question/[id]` | 28 |
| `/topic/[slug]` | 8 |
| `/_not-found` | 1 |
| **Total** | **43** |

---

## Next Recommended Phase

### Phase 8: PWA & Deploy ✅

- **PWA manifest** at `public/manifest.json` with bilingual name, description, theme color, and SVG icons
- **App icons** at `public/images/ui/icon-192.svg` and `icon-512.svg` — cute star-face design matching the existing logo
- **Root layout metadata** updated: Open Graph tags, Apple Web App meta, theme color viewport, manifest link, expanded keywords
- **README.md** created with full project overview, tech stack, setup instructions, content editing guide, audio/TTS notes, and Vercel deployment guide
- **Production build** verified: 42 static pages, 0 errors

#### PWA limitations

- **Basic PWA only.** No service worker, no offline caching, no push notifications. The manifest enables "Add to Home Screen" on mobile browsers but the app requires network access.
- **SVG icons** used instead of PNG. Most modern browsers support SVG in manifests, but some older Android versions may not show the icon on the home screen. PNG icons can be added later if needed.

---

### Phase 10 (Recommended Next): Content Expansion + Real Library Ingestion

With Phase 9's grounded-answer foundation in place, the natural next steps are:

1. **Expand the local source library.** Add more approved chunks per topic (target: 20+) and add parallel vi/en chunks for every fact so the Ask page is fully bilingual end-to-end.
2. **Real MP3 narration** — Record or generate audio for the most-used questions; drop files into `public/audio/` and set `audioVi`/`audioEn` fields. `SpeakButton` auto-switches with no code changes.
3. **Real AI illustrations** — Generate per-question images following `docs/illustration-style-guide.md`, safety-review them, then set `imageUrl` on each `Question`. `IllustrationCard` picks them up automatically.
4. **PDF ingestion pipeline (parent-side).** Behind an admin route, allow trusted adults to upload a PDF, chunk it, run safety review, and write rows into Supabase. The child-facing Ask page should stay unchanged: only `safetyStatus === "approved"` chunks ever surface.
5. **Supabase integration** — Real user accounts, persistent streaks, parent-dashboard analytics, and the live source library backing the Ask page.
6. **Vector / semantic search** — Once Supabase + pgvector are in place, upgrade `searchKnowledge.ts` to do embedding-based retrieval instead of keyword scoring, while keeping the same `SourceSearchResult` shape so the answer builder doesn't need to change.

