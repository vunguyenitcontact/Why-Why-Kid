# Technical Architecture: Vì Sao Nhỉ? / Why Why Kids

---

## 1. Technology Stack

### MVP (Phases 1–6)

| Concern | Choice | Rationale |
|---------|--------|-----------|
| **Framework** | Next.js 14+ (App Router) | SSG for performance, App Router for modern patterns, Vercel deployment |
| **Language** | TypeScript (strict) | Type safety for content schemas, catch errors early |
| **Styling** | Tailwind CSS v3+ | Rapid prototyping, mobile-first utilities, design tokens via config |
| **Data** | Local `.ts` files in `src/data/` | Zero infrastructure cost, version-controlled content, type-safe |
| **Audio** | Web Speech API | Free, built-in, no API costs, supports Vietnamese and English |
| **Images** | SVG placeholders → AI-generated PNGs | Scalable placeholders, future AI generation with review |
| **Deployment** | Vercel | Free tier, automatic Next.js optimization, global CDN |
| **Package Manager** | pnpm | Fast, disk-efficient |

### Post-MVP (Phase 7+)

| Concern | Choice | Rationale |
|---------|--------|-----------|
| **Database** | Supabase (PostgreSQL) | Free tier, auth, real-time, row-level security |
| **Auth** | Supabase Auth | Parent accounts, child profiles |
| **Storage** | Supabase Storage | Audio MP3s, reviewed illustrations |
| **PWA** | next-pwa | Offline support, installability |
| **Analytics** | Plausible or Umami | Privacy-friendly, no cookies, COPPA-compatible |

---

## 2. App Router Structure

```
src/app/
├── layout.tsx              # Root layout: fonts, LanguageProvider, global nav
├── page.tsx                # Homepage: daily question, topic grid, welcome
├── topic/
│   └── [slug]/
│       └── page.tsx        # Topic page: question list for a topic
├── question/
│   └── [id]/
│       └── page.tsx        # Question detail: explanation, story, vocab, quiz
├── quiz/
│   ├── page.tsx            # Quiz hub: pick a topic to quiz
│   └── [topicSlug]/
│       └── page.tsx        # Quiz for a specific topic
├── search/
│   └── page.tsx            # Search results page
├── parent/
│   └── page.tsx            # Parent dashboard (mock in MVP)
├── about/
│   └── page.tsx            # About the app
└── not-found.tsx           # Custom 404 page
```

### Routing Decisions

- **Static generation (SSG)** for all pages in MVP — all data is local, no dynamic API.
- Use `generateStaticParams()` for `[slug]` and `[id]` routes.
- All pages are server components by default. Use `"use client"` only for interactive components (language toggle, audio player, quiz interactions).

---

## 3. Component Architecture

### Layout Components (`src/components/layout/`)

| Component | Purpose |
|-----------|---------|
| `Header.tsx` | Logo, language toggle, search icon, parent mode link |
| `Footer.tsx` | Copyright, about link, language credits |
| `MobileNav.tsx` | Bottom navigation bar for mobile (Home, Topics, Quiz, Parent) |
| `PageContainer.tsx` | Max-width wrapper with consistent padding |

### Topic Components (`src/components/topic/`)

| Component | Purpose |
|-----------|---------|
| `TopicGrid.tsx` | Grid of topic cards on homepage |
| `TopicCard.tsx` | Single topic card with icon, name, question count |
| `TopicBanner.tsx` | Header banner on topic detail page |

### Question Components (`src/components/question/`)

| Component | Purpose |
|-----------|---------|
| `QuestionCard.tsx` | Preview card in topic list (question text, topic badge) |
| `QuestionDetail.tsx` | Full question page layout |
| `ExplanationBlock.tsx` | The main explanation text |
| `StoryBlock.tsx` | The story/analogy section |
| `VocabularyList.tsx` | Word cards with definitions |
| `ExperimentBlock.tsx` | Mini experiment instructions |
| `RelatedQuestions.tsx` | Links to related questions |

### Quiz Components (`src/components/quiz/`)

| Component | Purpose |
|-----------|---------|
| `QuizCard.tsx` | Single quiz question with multiple choice options |
| `QuizProgress.tsx` | Progress bar showing question X of Y |
| `QuizResult.tsx` | Score display with encouragement message |

### Audio Components (`src/components/audio/`)

| Component | Purpose |
|-----------|---------|
| `NarrationButton.tsx` | Play/pause button for TTS read-aloud |
| `AudioPlayer.tsx` | Future: MP3 player with progress bar |

### Language Components (`src/components/language/`)

| Component | Purpose |
|-----------|---------|
| `LanguageToggle.tsx` | Switch between vi / en / bilingual |
| `BilingualText.tsx` | Renders text based on current language mode |
| `LanguageBadge.tsx` | Shows which language a piece of content is in |

### UI Components (`src/components/ui/`)

| Component | Purpose |
|-----------|---------|
| `Button.tsx` | Styled button with variants (primary, secondary, ghost) |
| `Card.tsx` | Base card component with rounded corners, shadow |
| `Badge.tsx` | Small label (topic tag, age range, difficulty) |
| `SearchInput.tsx` | Search bar with icon |
| `LoadingSpinner.tsx` | Loading state indicator |
| `EmptyState.tsx` | "No results" or "Coming soon" message |

---

## 4. State Management

### Language State

```typescript
// src/context/LanguageContext.tsx
type LanguageMode = "vi" | "en" | "bilingual";

interface LanguageContextType {
  mode: LanguageMode;
  setMode: (mode: LanguageMode) => void;
  t: (content: BilingualContent) => string;       // returns text for current mode
  tBoth: (content: BilingualContent) => { vi: string; en: string }; // returns both
}
```

- Stored in React Context with `"use client"` provider.
- Default mode: `"bilingual"`.
- Persisted in `localStorage` so it survives page refreshes.

### Quiz State

```typescript
// src/hooks/useQuiz.ts
interface QuizState {
  currentIndex: number;
  answers: Record<string, string>;  // questionId → selected answer
  isComplete: boolean;
  score: number;
}
```

- Local component state via `useReducer`. No global state needed.
- Quiz state resets when navigating away.

### Audio State

```typescript
// src/hooks/useAudio.ts
interface AudioState {
  isPlaying: boolean;
  currentText: string;
  language: "vi-VN" | "en-US";
}
```

- Uses Web Speech API `SpeechSynthesis`.
- Stops on component unmount or navigation.

---

## 5. Data Layer (MVP)

### Data File Structure

```
src/data/
├── topics.ts                 # Array of Topic objects
├── questions/
│   ├── animals.ts            # Questions about animals
│   ├── space.ts              # Questions about space
│   ├── human-body.ts         # Questions about the human body
│   ├── nature.ts             # Questions about nature
│   ├── weather.ts            # Questions about weather
│   ├── food.ts               # Questions about food
│   ├── emotions.ts           # Questions about emotions
│   └── daily-life.ts         # Questions about daily life
├── quizzes.ts                # Quiz questions grouped by topic
├── vocabulary.ts             # Standalone vocabulary entries
└── daily-questions.ts        # Daily question rotation schedule
```

### Data Access Pattern

```typescript
// src/lib/content.ts

// Get all topics
export function getTopics(): Topic[] { ... }

// Get a single topic by slug
export function getTopicBySlug(slug: string): Topic | undefined { ... }

// Get questions for a topic
export function getQuestionsByTopic(topicSlug: string): Question[] { ... }

// Get a single question by ID
export function getQuestionById(id: string): Question | undefined { ... }

// Get today's daily question
export function getDailyQuestion(): Question { ... }

// Search questions by text
export function searchQuestions(query: string, lang: LanguageMode): Question[] { ... }

// Get quiz for a topic
export function getQuizByTopic(topicSlug: string): Quiz | undefined { ... }
```

- All functions are synchronous (local data).
- All functions return typed objects.
- Search uses simple string matching (no external library needed for MVP).

### Migration Path to Supabase (Phase 7)

1. Create Supabase tables matching the TypeScript interfaces.
2. Seed the database from the local data files.
3. Replace `src/lib/content.ts` functions with Supabase queries.
4. Component code stays the same — only the data access layer changes.
5. Add `loading` and `error` states to components.

---

## 6. Styling System

### Tailwind Configuration

```typescript
// tailwind.config.ts (key customizations)
{
  theme: {
    extend: {
      colors: {
        // Primary palette — warm and playful
        primary: { 50: '...', 100: '...', ..., 900: '...' },    // Warm orange
        secondary: { 50: '...', 100: '...', ..., 900: '...' },  // Sky blue
        accent: { 50: '...', 100: '...', ..., 900: '...' },     // Leaf green
        // Topic colors — one per topic
        topic: {
          animals: '#F59E0B',
          space: '#6366F1',
          body: '#EC4899',
          nature: '#10B981',
          weather: '#06B6D4',
          food: '#F97316',
          emotions: '#8B5CF6',
          daily: '#14B8A6',
        },
      },
      fontFamily: {
        display: ['Quicksand', 'sans-serif'],  // Headings — rounded, child-friendly
        body: ['Nunito', 'sans-serif'],         // Body text — readable, warm
      },
      borderRadius: {
        'kid': '1rem',      // Default rounded corners
        'kid-lg': '1.5rem', // Larger cards
      },
      fontSize: {
        'kid-sm': '0.9rem',    // Small labels
        'kid-base': '1.1rem',  // Body text (larger than default for readability)
        'kid-lg': '1.4rem',    // Subheadings
        'kid-xl': '1.8rem',    // Headings
        'kid-2xl': '2.2rem',   // Page titles
      },
    },
  },
}
```

### Design Tokens

- **Touch targets:** Minimum 44x44px for all interactive elements.
- **Spacing:** Use Tailwind's default scale. Prefer `p-4`, `gap-3`, `m-6`.
- **Shadows:** Use `shadow-md` for cards, `shadow-lg` for modals.
- **Animations:** Subtle hover effects (`transition-transform duration-200`), no distracting animations.
- **Dark mode:** Not in MVP. Future: parent dashboard could have dark mode.

---

## 7. Performance Targets

| Metric | Target | How |
|--------|--------|-----|
| First Contentful Paint | < 1.5s | SSG, optimized fonts |
| Largest Contentful Paint | < 2.5s | Image optimization, lazy loading |
| Total Blocking Time | < 200ms | Minimal client-side JS |
| Cumulative Layout Shift | < 0.1 | Fixed image dimensions, font-display swap |
| Lighthouse Performance | > 90 | SSG + CDN |
| Bundle size | < 100KB JS (initial) | Tree-shaking, code splitting |

### Optimization Strategies

1. **Static Generation:** All pages pre-rendered at build time.
2. **Image Optimization:** Use Next.js `<Image>` component with automatic optimization.
3. **Font Loading:** Use `next/font` for Quicksand and Nunito — no layout shift.
4. **Code Splitting:** Each page route is automatically code-split.
5. **Lazy Loading:** Illustrations below the fold use `loading="lazy"`.

---

## 8. Accessibility

| Requirement | Implementation |
|-------------|---------------|
| Keyboard navigation | All interactive elements focusable, visible focus ring |
| Screen reader | Semantic HTML, `aria-label` on icons, `alt` text on images |
| Color contrast | WCAG AA minimum (4.5:1 for text) |
| Text scaling | Use `rem` units, responsive font sizes |
| Motion sensitivity | `prefers-reduced-motion` media query for animations |
| Language attribute | `<html lang="vi">` or `<html lang="en">` based on mode |

---

## 9. Security & Privacy (MVP)

- **No user data collected.** No analytics, no cookies, no tracking in MVP.
- **No external API calls.** All content is local.
- **No user input stored.** Quiz answers are in-memory only.
- **Content Security Policy:** Restrict to self-hosted assets only.
- **No third-party scripts.** No ads, no social widgets, no tracking pixels.

### Post-MVP (Phase 7+)
- Supabase Row Level Security for user data.
- Parent-only auth (children don't create accounts).
- COPPA compliance review before collecting any data.
- Privacy policy page required before launch.

---

## 10. Development Workflow

### Local Development

```bash
pnpm install
pnpm dev          # Start dev server at localhost:3000
pnpm build        # Build for production
pnpm lint         # ESLint + TypeScript checking
```

### Branch Strategy (when using git)

- `main` — stable, deployable
- `dev` — active development
- Feature branches: `feature/phase-X-feature-name`

### Environment Variables

None required for MVP. Future:
```env
# Phase 7+
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
```
