# Development Roadmap: Vì Sao Nhỉ? / Why Why Kids

> Phased, incremental roadmap. Complete each phase before starting the next. Do not over-engineer.

---

## Phase 0: Project Setup & Documentation ✅

**Goal:** Establish the project knowledge base so every future session has full context.

### Deliverables
- [x] `CLAUDE.md` — operating guide
- [x] `docs/product-brief.md`
- [x] `docs/technical-architecture.md`
- [x] `docs/content-style-guide.md`
- [x] `docs/child-safety-content-policy.md`
- [x] `docs/audio-narration-guide.md`
- [x] `docs/illustration-style-guide.md`
- [x] `docs/data-model.md`
- [x] `docs/development-roadmap.md`
- [x] `docs/claude-prompts.md`

### Acceptance Criteria
- All 10 documentation files exist and are comprehensive.
- A new Claude Code session can read `CLAUDE.md` and understand the full project.

---

## Phase 1: Project Init & Homepage

**Goal:** Set up the Next.js project, create the data layer foundation, and build the homepage.

### Tasks

#### 1.1 Project Initialization
- [ ] Initialize Next.js 14+ with App Router, TypeScript, Tailwind CSS
- [ ] Configure `tsconfig.json` with strict mode and path aliases (`@/`)
- [ ] Configure Tailwind with custom theme (fonts, colors, spacing from tech doc)
- [ ] Add Google Fonts: Quicksand (display) + Nunito (body)
- [ ] Set up `globals.css` with base styles
- [ ] Create project structure (`src/types/`, `src/data/`, `src/components/`, etc.)

#### 1.2 Type Definitions
- [ ] Create `src/types/common.ts` (BilingualText, LanguageMode, etc.)
- [ ] Create `src/types/topic.ts`
- [ ] Create `src/types/question.ts` (Question, VocabularyEntry, Experiment)
- [ ] Create `src/types/quiz.ts`
- [ ] Create `src/types/daily-question.ts`

#### 1.3 Seed Data — Topics
- [ ] Create `src/data/topics.ts` with 8 topics (all fields populated)

#### 1.4 Seed Data — First Batch of Questions
- [ ] Create `src/data/questions/animals.ts` with 5 complete questions
- [ ] Create `src/data/questions/space.ts` with 5 complete questions
- [ ] (Other topics can start with 2–3 questions each)

#### 1.5 Data Access Layer
- [ ] Create `src/lib/content.ts` with all query functions
- [ ] Create `src/data/daily-questions.ts` with 14 days of entries

#### 1.6 Homepage
- [ ] Create `src/app/layout.tsx` (root layout with fonts, metadata)
- [ ] Create `src/app/page.tsx` (homepage)
- [ ] Build `TopicGrid` component — grid of topic cards
- [ ] Build `TopicCard` component — topic icon, name, question count
- [ ] Build `DailyQuestionCard` component — featured question of the day
- [ ] Build `Header` component — logo, app name
- [ ] Build `Footer` component — copyright, about link
- [ ] Create SVG placeholder illustrations for each topic

#### 1.7 Placeholder Images
- [ ] Create `public/images/placeholders/` with 8 topic placeholder SVGs
- [ ] Create `public/images/ui/` with logo placeholder

### Acceptance Criteria
- `pnpm dev` runs without errors.
- Homepage displays at `localhost:3000`.
- 8 topic cards are visible with names, emojis, and question counts.
- Daily question card shows one featured question.
- Mobile responsive (375px looks correct).
- All text is hardcoded bilingual (both vi and en visible by default).

---

## Phase 2: Topic Pages & Question Pages

**Goal:** Build the content browsing experience — topic detail pages and individual question pages.

### Tasks

#### 2.1 Topic Page
- [ ] Create `src/app/topic/[slug]/page.tsx`
- [ ] Build `TopicBanner` component — topic header with color, icon, description
- [ ] Build `QuestionCard` component — question preview card (clickable)
- [ ] Display all questions for the topic in a vertical list
- [ ] Use `generateStaticParams()` for static generation
- [ ] Back navigation to homepage

#### 2.2 Question Detail Page
- [ ] Create `src/app/question/[id]/page.tsx`
- [ ] Build `QuestionDetail` layout component
- [ ] Build `ExplanationBlock` component
- [ ] Build `StoryBlock` component
- [ ] Build `VocabularyList` component — word cards with definitions
- [ ] Build `ExperimentBlock` component (if experiment exists)
- [ ] Build `FunFactBlock` component
- [ ] Build `RelatedQuestions` component — links to related questions
- [ ] Back navigation to topic page

#### 2.3 Seed More Data
- [ ] Ensure each topic has at least 3 complete questions
- [ ] Add vocabulary entries to all questions
- [ ] Add experiments to at least 5 questions across different topics
- [ ] Add related question IDs

### Acceptance Criteria
- Clicking a topic card opens the topic page with its questions.
- Clicking a question card opens the full question detail page.
- All sections (explanation, story, vocabulary, experiment, fun fact) render correctly.
- Navigation: Homepage → Topic → Question → back to Topic → back to Homepage.
- All content displays in both Vietnamese and English (bilingual mode).

---

## Phase 3: Language Toggle, Quiz, Search

**Goal:** Add core interactive features — language switching, quizzes, and search.

### Tasks

#### 3.1 Language System
- [ ] Create `src/context/LanguageContext.tsx` with provider
- [ ] Create `src/hooks/useLanguage.ts` hook
- [ ] Build `LanguageToggle` component (vi / en / bilingual switch)
- [ ] Build `BilingualText` component (renders text based on language mode)
- [ ] Add `LanguageToggle` to Header
- [ ] Persist language preference in `localStorage`
- [ ] Update all page components to use `BilingualText`

#### 3.2 Quiz
- [ ] Create `src/data/quizzes.ts` with quizzes for at least 4 topics
- [ ] Create `src/app/quiz/page.tsx` — quiz hub (pick a topic)
- [ ] Create `src/app/quiz/[topicSlug]/page.tsx` — quiz for a topic
- [ ] Build `QuizCard` component — question with multiple choice
- [ ] Build `QuizProgress` component — progress bar
- [ ] Build `QuizResult` component — score and encouragement
- [ ] Create `src/hooks/useQuiz.ts` hook for quiz state management
- [ ] Positive feedback for correct, encouraging feedback for incorrect
- [ ] Link from question detail page to related quiz

#### 3.3 Search
- [ ] Create `src/app/search/page.tsx`
- [ ] Build `SearchInput` component
- [ ] Create `src/lib/search.ts` with text search function
- [ ] Search across question titles, explanations, and vocabulary
- [ ] Search in both Vietnamese and English
- [ ] Display results as `QuestionCard` components
- [ ] Add search icon to Header that links to search page
- [ ] Handle empty state ("No results found")

### Acceptance Criteria
- Language toggle switches between vi, en, and bilingual display.
- Language preference persists across page refreshes.
- Quiz flows correctly: start → answer questions → see results.
- Quiz shows correct/incorrect feedback with explanations.
- Search returns relevant results in both languages.
- All features work on mobile viewport.

---

## Phase 4: Daily Question & Parent Dashboard

**Goal:** Add the daily question feature and a static parent dashboard.

### Tasks

#### 4.1 Daily Question Enhancement
- [ ] Implement `getDailyQuestion()` logic in `src/lib/content.ts`
- [ ] Enhance `DailyQuestionCard` on homepage with full content preview
- [ ] Add "Yesterday's question" and "Tomorrow's preview" (optional)
- [ ] Add visual indicator that the question changes daily

#### 4.2 Parent Dashboard
- [ ] Create `src/types/parent-dashboard.ts`
- [ ] Create `src/data/parent-dashboard-mock.ts` with mock data
- [ ] Create `src/app/parent/page.tsx`
- [ ] Build parent dashboard layout — clean, data-focused (not child-playful)
- [ ] Display "Today's Activity" summary
- [ ] Display "Recent Activity" log
- [ ] Display "Favorite Topics" chart or list
- [ ] Display "Weekly Summary"
- [ ] Add simple age gate (e.g., "Hold this button for 3 seconds" or "Solve: 8 + 5 = ?")
- [ ] Add link to parent dashboard in Header (subtle, not prominent)

#### 4.3 Navigation Polish
- [ ] Build `MobileNav` component — bottom tab bar (Home, Topics, Quiz, Parent)
- [ ] Add breadcrumb navigation on inner pages
- [ ] Add "Next Question" / "Previous Question" navigation on question pages
- [ ] Add smooth scroll-to-top on page transitions

### Acceptance Criteria
- Daily question changes based on date.
- Parent dashboard displays mock data in a clean layout.
- Parent dashboard has an age gate.
- Mobile bottom navigation works correctly.
- Navigation between all pages is smooth and intuitive.

---

## Phase 5: Audio Narration & Illustrations

**Goal:** Add text-to-speech narration and improve visual content.

### Tasks

#### 5.1 Audio Narration
- [ ] Create `src/lib/audio.ts` with Web Speech API functions
- [ ] Create `src/hooks/useAudio.ts` hook
- [ ] Build `NarrationButton` component (play/pause toggle)
- [ ] Add narration button to question detail page
- [ ] Implement narration for: question, explanation, story, fun fact
- [ ] Add per-section read buttons for vocabulary and experiments
- [ ] Handle bilingual narration (Vietnamese first, then English)
- [ ] Handle voice loading asynchronously
- [ ] Handle browsers without Vietnamese TTS support
- [ ] Test on Chrome, Safari, Firefox, and mobile browsers
- [ ] Handle long text chunking for speech synthesis timeout issue

#### 5.2 Illustrations
- [ ] Generate AI illustrations for topic icons (8–10 icons)
- [ ] Review all AI-generated images against safety checklist
- [ ] Replace placeholder SVGs with approved illustrations
- [ ] Generate question illustrations for first 10 questions
- [ ] Optimize images: WebP format, correct dimensions
- [ ] Add proper `alt` text in data files
- [ ] Create quiz result illustrations (correct, incorrect, complete)

#### 5.3 Visual Polish
- [ ] Add hover effects to topic cards
- [ ] Add page transition animations (subtle fade-in)
- [ ] Add quiz answer feedback animations
- [ ] Ensure all animations respect `prefers-reduced-motion`
- [ ] Final mobile responsive review across all pages

### Acceptance Criteria
- Audio narration plays in Vietnamese and English on Chrome and Safari.
- Graceful fallback on Firefox and other unsupported browsers.
- All topic icons and at least 10 question illustrations are real (not placeholders).
- All images pass the safety and quality review checklists.
- Animations are smooth and not distracting.

---

## Phase 6: PWA & Deploy

**Goal:** Make the app installable and deploy to production.

### Tasks

#### 6.1 PWA Setup
- [ ] Add `next-pwa` or manual service worker configuration
- [ ] Create `manifest.json` (app name, icons, colors, orientation)
- [ ] Design and create PWA icons (192x192, 512x512)
- [ ] Configure offline support — cache static pages and assets
- [ ] Add "Install App" prompt on mobile
- [ ] Test offline mode — cached content should load without internet

#### 6.2 SEO & Metadata
- [ ] Add meta titles and descriptions to all pages
- [ ] Add Open Graph tags for social sharing
- [ ] Create `sitemap.xml`
- [ ] Create `robots.txt`
- [ ] Add structured data (JSON-LD) for educational content

#### 6.3 Performance Optimization
- [ ] Run Lighthouse audit — target 90+ on all categories
- [ ] Optimize images if needed
- [ ] Check bundle size — target < 100KB initial JS
- [ ] Ensure proper code splitting
- [ ] Add proper caching headers

#### 6.4 Deployment
- [ ] Set up Vercel project
- [ ] Configure custom domain (if available)
- [ ] Deploy to production
- [ ] Test all features on deployed version
- [ ] Test on real mobile devices (iOS Safari, Android Chrome)

### Acceptance Criteria
- App is installable as PWA on iOS and Android.
- App works offline for cached content.
- Lighthouse scores: Performance 90+, Accessibility 90+, SEO 90+.
- App is live on Vercel with a public URL.
- All features work correctly on production.

---

## Phase 7: Supabase Migration

**Goal:** Add a backend for user accounts, progress tracking, and real parent dashboard data.

### Tasks

#### 7.1 Supabase Setup
- [ ] Create Supabase project
- [ ] Define database schema (tables for topics, questions, quizzes, users, progress)
- [ ] Set up Row Level Security policies
- [ ] Seed database from local data files

#### 7.2 Authentication
- [ ] Add Supabase Auth for parent accounts
- [ ] Build login/signup pages
- [ ] Build child profile creation (parent-managed)
- [ ] Add simple avatar selection for children (emoji avatars)

#### 7.3 Data Migration
- [ ] Replace `src/lib/content.ts` with Supabase queries
- [ ] Add loading and error states to all data-fetching components
- [ ] Test that all existing features still work with database

#### 7.4 Progress Tracking
- [ ] Track questions viewed per child
- [ ] Track quiz scores per child
- [ ] Track experiment starts per child
- [ ] Build real parent dashboard with live data
- [ ] Add bookmarks / favorites

#### 7.5 Privacy & Compliance
- [ ] Implement COPPA-compliant parental consent flow
- [ ] Create privacy policy page
- [ ] Create terms of service page
- [ ] Add data deletion capability
- [ ] Review GDPR compliance if targeting EU users

### Acceptance Criteria
- Parents can create accounts and child profiles.
- Child activity is tracked and displayed on parent dashboard.
- All data access functions work with Supabase.
- Privacy policy and consent flow are in place.

---

## Phase 8: AI-Assisted Admin Content Generation

**Goal:** Use AI to help draft new content — admin-only, never child-facing.

### Tasks

#### 8.1 Admin Interface
- [ ] Create `/admin` route (password-protected, not in main navigation)
- [ ] Build admin dashboard showing content statistics
- [ ] Build content editor form for questions, quizzes, vocabulary

#### 8.2 AI Content Drafting
- [ ] Integrate AI API (e.g., Gemini or Claude) for content generation
- [ ] Create prompts that generate questions following the content style guide
- [ ] Generate bilingual content (Vietnamese + English) in one request
- [ ] AI output goes to "draft" status — never directly published
- [ ] Admin reviews, edits, and approves before publishing

#### 8.3 Bulk Operations
- [ ] Generate multiple questions for a topic in one batch
- [ ] Auto-generate quiz questions from question content
- [ ] Generate vocabulary entries from question text
- [ ] Translation review assistant (flag potentially unnatural translations)

#### 8.4 Illustration Generation
- [ ] AI generates illustration prompts from question content
- [ ] Generate images using the illustration style guide prompts
- [ ] Admin reviews and approves images before they go live

### Acceptance Criteria
- Admin can generate draft questions using AI.
- All AI-generated content requires human review before publishing.
- No AI-generated content is visible to children without review.
- Admin can bulk-generate and review content efficiently.

---

## Timeline Estimate

| Phase | Estimated Duration | Depends On |
|-------|-------------------|------------|
| Phase 0 | 1 day | — |
| Phase 1 | 3–4 days | Phase 0 |
| Phase 2 | 2–3 days | Phase 1 |
| Phase 3 | 3–4 days | Phase 2 |
| Phase 4 | 2–3 days | Phase 3 |
| Phase 5 | 3–4 days | Phase 4 |
| Phase 6 | 2–3 days | Phase 5 |
| Phase 7 | 5–7 days | Phase 6 |
| Phase 8 | 3–5 days | Phase 7 |

**Total MVP (Phases 0–6): ~16–22 days**
**Total with backend (Phases 0–7): ~21–29 days**
**Total with AI admin (Phases 0–8): ~24–34 days**

---

## Decision Log

Track key decisions here as the project evolves:

| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-05-01 | Use Next.js App Router | Modern patterns, SSG support, Vercel deployment |
| 2026-05-01 | Local data first, Supabase later | Zero infrastructure cost for MVP |
| 2026-05-01 | Web Speech API for TTS | Free, no API costs, decent quality |
| 2026-05-01 | Tailwind CSS for styling | Rapid prototyping, mobile-first utilities |
| 2026-05-01 | No AI chat for children in MVP | Child safety — curated content only |
| 2026-05-01 | Bilingual default mode | Core value proposition — Vietnamese + English |
