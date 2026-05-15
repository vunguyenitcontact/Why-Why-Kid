# Vì Sao Nhỉ? / Why Why Kids 🌟

> Bilingual Vietnamese-English educational web app for curious kids aged 4–10.

Inspired by "Mười Vạn Câu Hỏi Vì Sao" (A Million Whys), this app helps children explore science, nature, the human body, space, and everyday life through curated questions, stories, vocabulary, experiments, quizzes, and audio narration — all in both Vietnamese and English.

---

## ✨ Current MVP Features

| Feature | Description |
|---------|-------------|
| **Bilingual content** | Every question, explanation, story, and vocabulary word in Vietnamese + English. Three display modes: vi, en, bilingual (default). |
| **8 topic categories** | Animals, Space, Human Body, Nature, Weather, Food & Nutrition, Emotions, Daily Life |
| **28 curated questions** | Full explanations, fun facts, stories, vocabulary words, and simple experiments |
| **Interactive quizzes** | Multiple-choice quizzes per question with encouraging feedback (never "Wrong!") |
| **Daily question page** | Date-based deterministic daily question with streak mockup and related questions |
| **Local search** | Client-side search across all questions, topics, vocabulary, and tags |
| **Parent dashboard** | Mock stats, learning summary, offline activity suggestions, and trust section |
| **Audio narration** | Read-aloud for all content sections via Web Speech API |
| **Illustration system** | CSS placeholders ready for real images; data model supports `imageUrl` per question |
| **PWA support** | Basic installable PWA with manifest, icons, and theme color |

---

## 🛠 Tech Stack

| Concern | Choice |
|---------|--------|
| Framework | [Next.js](https://nextjs.org/) 16 (App Router, static export) |
| Language | TypeScript (strict mode) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 |
| Data (MVP) | Local `.ts` files in `src/data/` — no database |
| Audio (MVP) | Web Speech API (free, built-in browser TTS) |
| Images (MVP) | SVG placeholders + CSS gradient cards |
| Package Manager | npm |
| Deploy Target | [Vercel](https://vercel.com/) |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9+ (ships with Node.js 18+)

### Installation

```bash
git clone https://github.com/your-username/Why-Why-Kid.git
cd Why-Why-Kid
npm install
```

### Local Development

```bash
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000). Hot-reloads on file changes.

### Production Build

```bash
npm run build
npm start
```

Generates 42 static pages. The `npm start` command serves the production build locally.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (metadata, PWA manifest, fonts)
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles + Tailwind theme
│   ├── daily/              # /daily — Daily question page
│   ├── parents/            # /parents — Parent dashboard
│   ├── question/[id]/      # /question/:id — Question detail
│   └── topic/[slug]/       # /topic/:slug — Topic listing
├── components/             # React components by feature
│   ├── daily/              # DailyContent
│   ├── home/               # HomeWelcome, HomeTopicHeading
│   ├── language/           # BilingualText, LanguageToggle
│   ├── layout/             # Header, Footer
│   ├── question/           # QuestionContent, DailyQuestionCard
│   ├── quiz/               # QuizCard
│   ├── topic/              # TopicGrid
│   ├── IllustrationCard.tsx
│   ├── SearchBox.tsx
│   └── SpeakButton.tsx
├── context/                # React contexts
│   └── LanguageContext.tsx  # Language mode provider (vi / en / bilingual)
├── data/                   # Static content (local, no DB)
│   ├── topics.ts           # 8 topic definitions
│   ├── daily-questions.ts  # Date-to-question mappings
│   └── questions/          # Question files per topic
├── lib/                    # Utilities
│   ├── content.ts          # Data access layer (all get*, search functions)
│   └── audio.ts            # Web Speech API wrapper
└── types/                  # TypeScript interfaces
    ├── common.ts           # BilingualText, LanguageMode
    ├── question.ts         # Question type
    ├── quiz.ts             # QuizQuestion type
    ├── topic.ts            # Topic type
    └── daily-question.ts   # DailyQuestionMapping type

public/
├── manifest.json           # PWA manifest
└── images/ui/              # App icons (logo, PWA icons)
```

---

## ✏️ Content Editing Guide

All content lives in `src/data/` as typed TypeScript exports. No database, no CMS — just edit the files.

### Adding a new question

1. Open the topic file in `src/data/questions/` (e.g., `animals.ts`).
2. Add a new object to the array following the `Question` type from `src/types/question.ts`.
3. Every text field uses `{ vi: "...", en: "..." }` for bilingual support.
4. Set `published: true` to make it visible.
5. Optionally add quiz data following the `QuizQuestion` type from `src/types/quiz.ts`.

### Adding a new topic

1. Add the topic definition to `src/data/topics.ts`.
2. Create a matching question file in `src/data/questions/`.
3. Import and register the questions in `src/lib/content.ts`.

### Adding a daily question mapping

Edit `src/data/daily-questions.ts` to add date → question ID entries. If a date has no mapping, a deterministic fallback (day-of-year % total questions) is used.

---

## 🔊 Audio: Web Speech API

The app uses the **Web Speech API** (`window.speechSynthesis`) for text-to-speech narration. This is:

- ✅ **Free** — no API key, no paid service, no server
- ✅ **Built-in** — works in Chrome, Safari, Edge, and most modern browsers
- ⚠️ **Variable quality** — voice quality depends on the user's OS and browser
- ⚠️ **Vietnamese support** — available on Chrome (Android/Desktop) and Safari (iOS/macOS). Firefox may lack a Vietnamese voice; the button shows a "not supported" state in that case.
- ⚠️ **Long text chunking** — text is auto-split at sentence boundaries (~200 chars) to work around Chrome's 15-second speech cutoff.

### Future TTS Provider Support

The data model already supports MP3 audio fields (`audioVi`, `audioEn`, `storyAudioVi`, `storyAudioEn` on the `Question` type). To upgrade:

1. Generate or record MP3 files for each question.
2. Place them in `public/audio/{vi,en}/`.
3. Set the audio URL fields in the question data.
4. The `SpeakButton` component will **automatically prefer MP3s** over Web Speech API when available — no code changes needed.

Potential future providers: Google Cloud TTS, Amazon Polly, Azure Speech, or ElevenLabs (all paid, out of MVP scope).

---

## 🌐 Deploying to Vercel

This project is optimized for [Vercel](https://vercel.com/) deployment.

### One-click deploy

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed.
4. Click **Deploy**.

### Manual deploy via CLI

```bash
npm install -g vercel
vercel
```

### Environment variables

None required for the MVP. All data is local and statically generated.

### Notes

- The app generates **42 static pages** at build time — no server runtime needed.
- Static assets (icons, SVGs) are served from `public/`.
- The PWA manifest is at `/manifest.json`.
- No API routes, no server-side rendering, no database connections.

---

## 📋 Development Phases

| Phase | Status | Description |
|-------|--------|-------------|
| 0 | ✅ | Project setup & documentation |
| 1 | ✅ | Homepage & topic grid |
| 2 | ✅ | Topic pages & question detail pages |
| 3 | ✅ | Interactive quiz |
| 4 | ✅ | Local search UI |
| 5 | ✅ | Daily question page & learning habit UI |
| 6 | ✅ | Parent dashboard |
| 7 | ✅ | Audio narration & illustrations |
| 8 | ✅ | PWA & deployment preparation |
| 9 | 🔲 | Real MP3 narration (future) |
| 10 | 🔲 | Real AI illustrations (future) |
| 11 | 🔲 | Supabase integration, user accounts, real streaks (future) |

---

## 🔒 Safety

This app follows strict child-safety rules:

- No AI chat for children
- No external links, ads, or in-app purchases
- No user-generated content
- No data collection in MVP
- Quiz feedback is always encouraging (never "Wrong!")
- Experiments use household items only (no fire, sharp objects, chemicals)
- All images reviewed for age-appropriateness

---

## 📄 License

This project is private. All rights reserved.
