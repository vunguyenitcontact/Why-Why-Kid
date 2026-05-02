# Claude Prompts: Vì Sao Nhỉ? / Why Why Kids

> Reusable prompts to copy/paste into Claude Code for each development phase.
> Each prompt is self-contained — paste it and Claude will know what to do.

---

## How to Use

1. **Always start a new session** by asking Claude to read `CLAUDE.md`.
2. **Copy the relevant phase prompt** below and paste it.
3. **Wait for completion** before moving to the next phase.
4. **Review the output** and test before proceeding.

---

## Prompt: Start Any Session

> Use this at the beginning of every Claude Code session.

```
Read CLAUDE.md and docs/development-roadmap.md first.
Confirm which phase we're currently on and what's left to do.
Do not start building until I confirm.
```

---

## Phase 1: Project Init & Homepage

### Prompt 1.1 — Initialize Project

```
We are building "Vì Sao Nhỉ? / Why Why Kids" — Phase 1.

Read CLAUDE.md for full context.

Step 1: Initialize a Next.js 14+ project in this directory with:
- App Router
- TypeScript (strict mode)
- Tailwind CSS
- pnpm as package manager
- Path alias @/ pointing to src/

Step 2: Configure tailwind.config.ts with the custom theme from
docs/technical-architecture.md (colors, fonts, spacing, border-radius).

Step 3: Add Google Fonts (Quicksand for display, Nunito for body) using next/font.

Step 4: Set up globals.css with base styles.

Step 5: Create the project folder structure:
- src/types/
- src/data/
- src/data/questions/
- src/components/layout/
- src/components/topic/
- src/components/question/
- src/components/quiz/
- src/components/audio/
- src/components/language/
- src/components/ui/
- src/hooks/
- src/context/
- src/lib/
- public/images/topics/
- public/images/questions/
- public/images/placeholders/
- public/images/ui/

Verify: pnpm dev runs without errors.
Do not build any pages yet — just the foundation.
```

### Prompt 1.2 — Type Definitions & Data

```
We are on Phase 1 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/data-model.md for full context.

Create all TypeScript type definitions:
1. src/types/common.ts — BilingualText, LanguageMode, AgeRange, Difficulty,
   ContentStatus, ImageRef, AudioRef
2. src/types/topic.ts — Topic interface
3. src/types/question.ts — Question, VocabularyEntry, Experiment interfaces
4. src/types/quiz.ts — Quiz, QuizQuestion, QuizOption interfaces
5. src/types/daily-question.ts — DailyQuestionEntry interface

Then create seed data:
6. src/data/topics.ts — All 8 topics with complete data (slug, name, description,
   emoji, color, backgroundColor, icon, order, questionCount)
7. src/data/questions/animals.ts — 5 complete questions with vocabulary, experiments,
   fun facts. Follow docs/content-style-guide.md for writing quality.
8. src/data/questions/space.ts — 5 complete questions.
9. src/data/daily-questions.ts — 14 daily question entries.
10. src/lib/content.ts — All data access functions: getTopics, getTopicBySlug,
    getQuestionsByTopic, getQuestionById, getDailyQuestion, searchQuestions, getAllQuestions.

Content requirements:
- All content must be bilingual (vi + en) and follow docs/content-style-guide.md.
- All content must pass docs/child-safety-content-policy.md.
- Questions must be genuinely interesting to a 6-year-old.
- Vietnamese must be natural, not machine-translated.
```

### Prompt 1.3 — Homepage UI

```
We are on Phase 1 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/technical-architecture.md.

Build the homepage and layout components:

1. src/app/layout.tsx — Root layout with:
   - Fonts (Quicksand, Nunito)
   - Meta title: "Vì Sao Nhỉ? | Why Why Kids"
   - Meta description (bilingual educational app)
   - Header and Footer components

2. src/components/layout/Header.tsx — App logo/name, centered.
   (Language toggle and search come in Phase 3.)

3. src/components/layout/Footer.tsx — Simple copyright line.

4. src/components/topic/TopicCard.tsx — Card showing:
   - Topic emoji + name (both vi and en)
   - Question count badge
   - Topic-colored background
   - Rounded corners, shadow, hover effect
   - Links to /topic/[slug]

5. src/components/topic/TopicGrid.tsx — Responsive grid of TopicCards.
   Mobile: 2 columns. Tablet: 3 columns. Desktop: 4 columns.

6. src/components/question/DailyQuestionCard.tsx — Featured card showing:
   - "Câu hỏi hôm nay / Question of the Day" header
   - Question text (both languages)
   - Topic badge
   - "Read more" link to /question/[id]

7. src/app/page.tsx — Homepage with:
   - Welcome message (bilingual)
   - DailyQuestionCard
   - TopicGrid
   - Playful, warm, mobile-first design

8. Create placeholder SVG files in public/images/placeholders/ for each topic.

Design requirements:
- Mobile-first (375px primary viewport).
- Warm, playful, child-friendly aesthetic.
- Large touch targets (min 44x44px).
- All text bilingual (show both Vietnamese and English).
- Use the custom Tailwind theme (topic colors, kid font sizes, rounded corners).
```

---

## Phase 2: Topic & Question Pages

### Prompt 2.1 — Topic & Question Pages

```
We are on Phase 2 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/technical-architecture.md.

Build topic and question detail pages:

1. src/app/topic/[slug]/page.tsx
   - Use generateStaticParams() for all topic slugs
   - TopicBanner at top (icon, name, description, topic color background)
   - List of QuestionCards for the topic
   - Back link to homepage

2. src/components/topic/TopicBanner.tsx
   - Full-width header with topic color
   - Topic emoji/icon + name (bilingual)
   - Description text
   - Question count

3. src/components/question/QuestionCard.tsx
   - Compact card showing question text (bilingual)
   - Topic badge
   - Difficulty indicator
   - Links to /question/[id]

4. src/app/question/[id]/page.tsx
   - Use generateStaticParams() for all question IDs
   - Full question detail layout
   - Sections: Explanation, Story, Vocabulary, Experiment (if exists),
     Fun Fact, Related Questions
   - Back link to topic page

5. Build section components:
   - ExplanationBlock.tsx
   - StoryBlock.tsx
   - VocabularyList.tsx (word cards with word, definition, example)
   - ExperimentBlock.tsx (materials, steps, safety note, what happens)
   - FunFactBlock.tsx (highlighted fun fact)
   - RelatedQuestions.tsx (links to related questions)

6. Seed remaining data:
   - Ensure each of the 8 topics has at least 3 complete questions
   - Add experiments to at least 5 questions
   - Add related question IDs

Design requirements:
- Each section should be visually distinct (different background, icon)
- Vocabulary words should look like flashcards
- Experiment steps should be numbered and clear
- All content bilingual (both vi and en visible)
- Smooth navigation: Home → Topic → Question → back
```

---

## Phase 3: Language Toggle, Quiz, Search

### Prompt 3.1 — Language System

```
We are on Phase 3 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/technical-architecture.md (Section 4: State Management).

Build the language toggle system:

1. src/context/LanguageContext.tsx — React context provider with:
   - mode: "vi" | "en" | "bilingual" (default: "bilingual")
   - setMode function
   - t(content: BilingualText) → returns string for current mode
   - tBoth(content: BilingualText) → returns both versions
   - Persist to localStorage

2. src/hooks/useLanguage.ts — Hook to consume the context.

3. src/components/language/LanguageToggle.tsx
   - Three-way toggle: 🇻🇳 Tiếng Việt | 🇬🇧 English | 🌐 Both
   - Clear active state
   - Add to Header component

4. src/components/language/BilingualText.tsx
   - Takes a BilingualText and renders based on current mode
   - In bilingual mode: shows Vietnamese first (larger), English second (smaller, different color)
   - In single language mode: shows only the selected language

5. Update ALL existing page components and data-displaying components
   to use BilingualText and useLanguage instead of hardcoded bilingual display.

6. Wrap the app in LanguageProvider in layout.tsx.

Test: Switch between all three modes on every page — all text should update.
```

### Prompt 3.2 — Quiz System

```
We are on Phase 3 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/data-model.md (Section 6: Quiz).

Build the quiz system:

1. src/data/quizzes.ts — Create quizzes for at least 4 topics
   (animals, space, human-body, nature). 3-4 questions each.
   Follow docs/content-style-guide.md Section 9 for quiz rules.

2. src/hooks/useQuiz.ts — Quiz state management with useReducer:
   - currentIndex, answers, isComplete, score
   - startQuiz, answerQuestion, nextQuestion, resetQuiz

3. src/app/quiz/page.tsx — Quiz hub:
   - Grid of topics with "Start Quiz" buttons
   - Shows quiz availability per topic

4. src/app/quiz/[topicSlug]/page.tsx — Quiz for a topic:
   - Displays one question at a time
   - Multiple choice options
   - Immediate feedback after each answer
   - Progress bar
   - Final results screen

5. Components:
   - QuizCard.tsx — Single question with options (bilingual)
   - QuizProgress.tsx — Visual progress bar
   - QuizResult.tsx — Score, encouragement message, "Try Again" button

6. Feedback:
   - Correct: "Giỏi lắm! / Great job! 🎉" + explanation
   - Incorrect: "Gần đúng rồi! / Almost! 💪" + explanation + correct answer
   - Never say "Wrong!" or "Sai!"

7. Add link from question detail pages to the topic's quiz.
```

### Prompt 3.3 — Search

```
We are on Phase 3 of "Vì Sao Nhỉ? / Why Why Kids."

Build the search feature:

1. src/lib/search.ts — Simple text search function:
   - Search query matches against question titles, explanations, vocabulary words
   - Search in both Vietnamese and English regardless of language mode
   - Case-insensitive, diacritic-insensitive
   - Return matched Question objects

2. src/app/search/page.tsx — Search page:
   - SearchInput at top
   - Results displayed as QuestionCard components
   - Empty state: friendly message with mascot placeholder
   - Shows result count

3. src/components/ui/SearchInput.tsx:
   - Input field with search icon
   - Debounced input (300ms)
   - Clear button
   - Bilingual placeholder text

4. Add search icon to Header that links to /search.
```

---

## Phase 4: Daily Question & Parent Dashboard

### Prompt 4.1 — Daily Question & Parent Dashboard

```
We are on Phase 4 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md.

1. Enhance DailyQuestionCard:
   - Show full question preview with explanation snippet
   - Add topic badge and illustration
   - "Read More" button with animation
   - Visual indicator that it's a daily feature (star icon, "Hôm nay / Today" badge)

2. Build parent dashboard:
   a. src/types/parent-dashboard.ts — Types from docs/data-model.md Section 8
   b. src/data/parent-dashboard-mock.ts — Mock data
   c. src/app/parent/page.tsx — Dashboard with:
      - Age gate: "Solve this: 12 + 7 = ?" (simple math parents can solve, children likely cannot)
      - Today's activity summary (questions explored, quizzes taken, time)
      - Recent activity log (timestamped list)
      - Favorite topics (visual chart or cards)
      - Weekly summary
      - Clean, professional design (not childish — this is for parents)
   d. Add subtle "For Parents" link in Header/Footer

3. Build MobileNav (bottom tab bar):
   - 4 tabs: 🏠 Home | 📚 Topics | ❓ Quiz | 👨‍👩‍👧 Parent
   - Fixed at bottom on mobile, hidden on desktop
   - Active tab highlighted
   - Child-friendly icons and labels (bilingual)

4. Add breadcrumb navigation on topic and question pages.
5. Add "Next / Previous Question" buttons on question detail pages.
```

---

## Phase 5: Audio & Illustrations

### Prompt 5.1 — Audio Narration

```
We are on Phase 5 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md and docs/audio-narration-guide.md.

Build the audio narration system:

1. src/lib/audio.ts — Web Speech API wrapper:
   - speak(options: NarrationOptions): start speech
   - stopSpeaking(): cancel current speech
   - isSpeechSupported(): feature detection
   - getVoiceForLang(): find best voice for vi-VN or en-US
   - loadVoices(): async voice loading
   - splitIntoChunks(): handle long text timeout issue
   - prepareForTTS(): clean text for speech

2. src/hooks/useAudio.ts — React hook:
   - isPlaying, isSupported states
   - play(text, lang) and stop() functions
   - Cleanup on unmount

3. src/components/audio/NarrationButton.tsx:
   - Play/pause toggle
   - 🔊 Nghe / Listen (default) → ⏸ Dừng / Pause (playing)
   - Disabled state if not supported
   - Large touch target (48x48px)

4. Add NarrationButton to question detail page:
   - Main button reads: question → explanation → story → fun fact
   - Per-section buttons for vocabulary words and experiments
   - In bilingual mode: read Vietnamese first, pause 1s, then English

5. Handle edge cases:
   - Browser doesn't support Vietnamese voice: show message
   - Speech interrupted by navigation: stop on unmount
   - iOS gesture requirement: only play on button click

Test on: Chrome (desktop + mobile), Safari (desktop + iOS).
```

### Prompt 5.2 — Illustrations

```
We are on Phase 5 of "Vì Sao Nhỉ? / Why Why Kids."

Read docs/illustration-style-guide.md.

Generate and integrate illustrations:

1. Generate topic icon illustrations for all 8 topics using the image
   generation tool. Follow the art style, color palette, and prompt
   templates in the illustration style guide.

2. Generate question illustrations for at least 10 questions
   (prioritize animals and space topics). Use the prompt template
   with appropriate negative prompts.

3. Review each generated image against the illustration review checklist
   (safety, quality, technical, inclusivity).

4. Save approved images to:
   - public/images/topics/ for topic icons
   - public/images/questions/ for question illustrations
   Follow the file naming convention in the guide.

5. Update data files to reference real image paths instead of placeholders.

6. Add visual polish:
   - Hover scale effect on topic cards (transform: scale(1.05))
   - Subtle fade-in animation on page load
   - Quiz answer feedback animations (shake for wrong, bounce for right)
   - Respect prefers-reduced-motion
```

---

## Phase 6: PWA & Deploy

### Prompt 6.1 — PWA & Deployment

```
We are on Phase 6 of "Vì Sao Nhỉ? / Why Why Kids."

Read CLAUDE.md.

1. PWA Setup:
   - Add service worker for offline caching
   - Create manifest.json (app name in both languages, theme colors,
     orientation: portrait, display: standalone)
   - Create PWA icons (192x192, 512x512)
   - Configure offline support: cache all static pages and assets
   - Add install prompt for mobile users

2. SEO & Metadata:
   - Add meta titles and descriptions to all pages (bilingual)
   - Add Open Graph tags
   - Create sitemap.xml (all topic and question pages)
   - Create robots.txt
   - Add JSON-LD structured data for educational content

3. Performance:
   - Run Lighthouse audit
   - Fix any issues to reach 90+ on all categories
   - Verify bundle size < 100KB initial JS
   - Verify images are optimized (WebP, correct sizes)

4. Prepare for deployment:
   - Verify pnpm build succeeds
   - Test all features in production build
   - Document deployment steps

Do NOT deploy — just prepare everything. I will deploy manually.
```

---

## Utility Prompts

### Add New Questions to a Topic

```
Read CLAUDE.md, docs/content-style-guide.md, and docs/child-safety-content-policy.md.

Add [NUMBER] new questions to the [TOPIC_NAME] topic.

Each question must include:
- Bilingual question (vi + en)
- Explanation (50–100 words per language)
- Story/analogy
- Fun fact
- 3–5 vocabulary words with definitions and examples
- Mini experiment (if applicable and safe)
- 3 quiz options (1 correct, 2 incorrect)
- Related question IDs
- Proper ID format: q-[topic]-[number]
- Status: "published"

Make the questions genuinely interesting to a 6-year-old.
Vietnamese must be natural, not machine-translated.
Run all content through the safety checklist before adding.
```

### Fix a Bug

```
Read CLAUDE.md for project context.

Bug description: [DESCRIBE THE BUG]

Steps to reproduce:
1. [STEP 1]
2. [STEP 2]

Expected behavior: [WHAT SHOULD HAPPEN]
Actual behavior: [WHAT ACTUALLY HAPPENS]

Fix the bug. Test that the fix works. Make sure nothing else breaks.
```

### Add a New Feature

```
Read CLAUDE.md and docs/development-roadmap.md.

I want to add: [DESCRIBE FEATURE]

Before building:
1. Check if this feature is in the roadmap and which phase it belongs to.
2. Check if the feature conflicts with child safety policy.
3. Propose the implementation approach.
4. Wait for my approval before writing code.
```

### Content Review

```
Read CLAUDE.md and docs/child-safety-content-policy.md.

Review all content in src/data/ for:
1. Factual accuracy
2. Age-appropriateness
3. Vietnamese diacritic correctness
4. Natural language (not robotic translations)
5. Child safety compliance
6. Experiment safety
7. Quiz answer clarity

Report any issues found and suggest fixes.
```

### Performance Audit

```
Read CLAUDE.md.

Run a performance audit:
1. Check bundle size (pnpm build)
2. Check for unnecessary dependencies
3. Verify images are optimized
4. Check for render-blocking resources
5. Verify code splitting is working
6. Check for memory leaks in audio/speech synthesis
7. Report findings and fix critical issues.
```

---

## Prompt Templates for Content Generation

### Generate a Single Question

```
Read docs/content-style-guide.md and docs/child-safety-content-policy.md.

Write a complete question entry about: "[QUESTION TEXT]"
Topic: [TOPIC_SLUG]
ID: q-[topic]-[number]

Include all fields from src/types/question.ts:
- question (vi + en)
- explanation (vi + en, 50-100 words each)
- story (vi + en, relatable analogy)
- funFact (vi + en)
- vocabulary (3-5 entries with word, definition, example, pronunciation)
- experiment (if applicable — must pass safety checklist)
- ageRange, difficulty, tags, status

Output as TypeScript object matching the Question interface.
Vietnamese must be natural and correct.
```

### Generate Illustration Prompt

```
Read docs/illustration-style-guide.md.

Generate an illustration prompt for:
Question: "[QUESTION TEXT]"
Topic: [TOPIC]

Follow the prompt template from the illustration style guide.
Include the correct topic color palette.
Include the standard negative prompts.
Output the complete prompt ready for image generation.
```
