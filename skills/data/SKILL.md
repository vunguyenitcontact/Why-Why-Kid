# Skill: Data Modeling — Vì Sao Nhỉ? / Why Why Kids

> Use this skill when creating TypeScript data models, writing sample question data, building data access functions, and planning the future Supabase migration.

---

## When to Use This Skill

- Creating or modifying TypeScript interfaces in `src/types/`.
- Writing seed data in `src/data/`.
- Building data access functions in `src/lib/content.ts`.
- Adding new topics, questions, quizzes, or vocabulary.
- Planning or implementing the Supabase migration (Phase 7).
- Creating mock data for the parent dashboard.
- Validating data integrity (correct IDs, cross-references, required fields).

---

## Project-Specific Rules

### 1. Data Lives in TypeScript Files (MVP)

All content is stored as typed TypeScript arrays in `src/data/`. No JSON files, no API calls, no database.

```
src/data/
├── topics.ts                 # Topic[]
├── questions/
│   ├── animals.ts            # Question[]
│   ├── space.ts              # Question[]
│   ├── human-body.ts         # Question[]
│   ├── nature.ts             # Question[]
│   ├── weather.ts            # Question[]
│   ├── food.ts               # Question[]
│   ├── emotions.ts           # Question[]
│   └── daily-life.ts         # Question[]
├── quizzes.ts                # Quiz[]
├── daily-questions.ts        # DailyQuestionEntry[]
├── vocabulary.ts             # VocabularyEntry[] (standalone, if needed)
└── parent-dashboard-mock.ts  # ParentDashboardData
```

### 2. Every Data File Exports a Typed Array

```typescript
// ✅ Correct
import { Question } from "@/types/question";

export const animalQuestions: Question[] = [
  { /* ... */ },
  { /* ... */ },
];

// ❌ Wrong — no type annotation
export const animalQuestions = [
  { /* ... */ },
];

// ❌ Wrong — default export
export default [
  { /* ... */ },
];
```

### 3. All Strings Are Bilingual

Every user-facing string uses the `BilingualText` interface:

```typescript
interface BilingualText {
  vi: string;
  en: string;
}
```

If you write a data entry with a plain string where `BilingualText` is expected, TypeScript will catch it — but don't rely on that. Always write both languages from the start.

### 4. ID Conventions

| Entity | Pattern | Example |
|--------|---------|---------|
| Question | `q-{topicSlug}-{3digits}` | `q-animals-001` |
| Quiz | `quiz-{topicSlug}` | `quiz-animals` |
| Quiz Question | `qq-{topicSlug}-{3digits}` | `qq-animals-001` |
| Vocabulary | `vocab-{kebab-case}` | `vocab-photosynthesis` |
| Topic | `{kebab-case}` (slug) | `human-body` |

IDs must be:
- Unique across the entire dataset.
- Stable — never change an ID after it's created (other entries may reference it).
- Lowercase, kebab-case.

### 5. Data Access Layer

All data queries go through `src/lib/content.ts`. Components never import data files directly.

```typescript
// ✅ Correct — component uses content.ts
import { getQuestionById } from "@/lib/content";
const question = getQuestionById("q-animals-001");

// ❌ Wrong — component imports data directly
import { animalQuestions } from "@/data/questions/animals";
```

---

## Do and Don't Rules

### Do

- ✅ Export named typed arrays from data files.
- ✅ Use `satisfies` operator for inline type-checking during development.
- ✅ Keep all data access in `src/lib/content.ts`.
- ✅ Ensure every question's `topicSlug` matches an existing topic's `slug`.
- ✅ Ensure every `relatedQuestionIds` entry references a real question ID.
- ✅ Ensure `dailyQuestions` entries reference real question IDs.
- ✅ Include all required fields — TypeScript will error on missing fields.
- ✅ Use `readonly` arrays in types when data shouldn't be mutated.
- ✅ Keep question data files per-topic (not one giant file).
- ✅ Number questions sequentially within each topic (`001`, `002`, `003`).

### Don't

- ❌ Use `any` type anywhere.
- ❌ Use `as` type assertions to silence type errors — fix the data instead.
- ❌ Create circular references between data files.
- ❌ Import data files directly in components — always go through `content.ts`.
- ❌ Store computed values in data (e.g., `questionCount` in topics should be computed from actual data, or kept manually accurate).
- ❌ Use sequential numeric IDs without the topic prefix (e.g., `001` alone is ambiguous).
- ❌ Duplicate IDs across topics.
- ❌ Leave `relatedQuestionIds` referencing questions that don't exist.
- ❌ Mix data and logic in data files — data files export data, `content.ts` has logic.

---

## Implementation Checklist

### Type Definitions

- [ ] `src/types/common.ts` — BilingualText, LanguageMode, AgeRange, Difficulty, ContentStatus, ImageRef, AudioRef.
- [ ] `src/types/topic.ts` — Topic interface.
- [ ] `src/types/question.ts` — Question, VocabularyEntry, Experiment interfaces.
- [ ] `src/types/quiz.ts` — Quiz, QuizQuestion, QuizOption interfaces.
- [ ] `src/types/daily-question.ts` — DailyQuestionEntry interface.
- [ ] `src/types/parent-dashboard.ts` — ParentDashboardData, ActivityEntry, FavoriteTopicEntry.
- [ ] All types use `BilingualText` for user-facing strings.
- [ ] No `any` types.
- [ ] Types are exported as named exports.

### Data Files

- [ ] `src/data/topics.ts` — All 8 topics with every field populated.
- [ ] `src/data/questions/{topic}.ts` — At least 3 questions per topic initially, 5+ as content matures.
- [ ] `src/data/quizzes.ts` — At least 4 topic quizzes with 3–4 questions each.
- [ ] `src/data/daily-questions.ts` — At least 14 entries (two weeks of daily questions).
- [ ] `src/data/parent-dashboard-mock.ts` — Realistic mock data.
- [ ] Every question has a valid `topicSlug` matching a real topic.
- [ ] Every `relatedQuestionIds` entry references a real question ID.
- [ ] Every question has 3–5 vocabulary entries.
- [ ] IDs follow the naming convention.
- [ ] No duplicate IDs.

### Data Access Functions

- [ ] `getTopics(): Topic[]` — Returns all topics sorted by `order`.
- [ ] `getTopicBySlug(slug: string): Topic | undefined`.
- [ ] `getQuestionsByTopic(topicSlug: string): Question[]` — Returns questions sorted by `order`.
- [ ] `getQuestionById(id: string): Question | undefined`.
- [ ] `getAllQuestions(): Question[]` — Returns all questions across all topics.
- [ ] `getDailyQuestion(): Question` — Returns today's question with cycle fallback.
- [ ] `searchQuestions(query: string, lang?: LanguageMode): Question[]` — Text search.
- [ ] `getQuizByTopic(topicSlug: string): Quiz | undefined`.
- [ ] All functions return typed results (no `any`).
- [ ] All functions are synchronous (local data).

---

## Type Definitions Reference

### Core Types

```typescript
// src/types/common.ts

export interface BilingualText {
  vi: string;
  en: string;
}

export type LanguageMode = "vi" | "en" | "bilingual";

export interface AgeRange {
  min: number;
  max: number;
}

export type Difficulty = "easy" | "medium" | "hard";

export type ContentStatus = "draft" | "review" | "published";

export interface ImageRef {
  src: string;
  alt: BilingualText;
  width: number;
  height: number;
}

export interface AudioRef {
  vi?: string;
  en?: string;
}
```

### Topic

```typescript
// src/types/topic.ts

export interface Topic {
  slug: string;
  name: BilingualText;
  description: BilingualText;
  emoji: string;
  color: string;
  backgroundColor: string;
  icon: ImageRef;
  order: number;
  questionCount: number;
}
```

### Question (Full)

```typescript
// src/types/question.ts

export interface Question {
  id: string;
  topicSlug: string;
  question: BilingualText;
  explanation: BilingualText;
  story: BilingualText;
  funFact: BilingualText;
  vocabulary: VocabularyEntry[];
  experiment?: Experiment;
  quizQuestionIds?: string[];
  illustration: ImageRef;
  audio?: {
    explanation?: AudioRef;
    story?: AudioRef;
    funFact?: AudioRef;
  };
  ageRange: AgeRange;
  difficulty: Difficulty;
  tags: string[];
  relatedQuestionIds: string[];
  status: ContentStatus;
  order: number;
}

export interface VocabularyEntry {
  id: string;
  word: BilingualText;
  definition: BilingualText;
  example: BilingualText;
  pronunciation?: BilingualText;
  relatedQuestionIds?: string[];
}

export interface Experiment {
  title: BilingualText;
  materials: BilingualText[];
  steps: BilingualText[];
  safetyNote: BilingualText;
  whatHappens: BilingualText;
  estimatedMinutes: number;
  requiresSupervision: boolean; // Always true
}
```

---

## Data Access Patterns

### Content Library (`src/lib/content.ts`)

```typescript
import { topics } from "@/data/topics";
import { animalQuestions } from "@/data/questions/animals";
import { spaceQuestions } from "@/data/questions/space";
// ... import all topic question files

import { quizzes } from "@/data/quizzes";
import { dailyQuestions } from "@/data/daily-questions";

import type { Topic } from "@/types/topic";
import type { Question } from "@/types/question";
import type { Quiz } from "@/types/quiz";

// Aggregate all questions into one array
const allQuestions: Question[] = [
  ...animalQuestions,
  ...spaceQuestions,
  // ... all topic questions
];

export function getTopics(): Topic[] {
  return [...topics].sort((a, b) => a.order - b.order);
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find(t => t.slug === slug);
}

export function getQuestionsByTopic(topicSlug: string): Question[] {
  return allQuestions
    .filter(q => q.topicSlug === topicSlug && q.status === "published")
    .sort((a, b) => a.order - b.order);
}

export function getQuestionById(id: string): Question | undefined {
  return allQuestions.find(q => q.id === id);
}

export function getAllQuestions(): Question[] {
  return allQuestions.filter(q => q.status === "published");
}

export function getDailyQuestion(): Question {
  const today = new Date().toISOString().split("T")[0];
  const entry = dailyQuestions.find(dq => dq.date === today);

  if (entry) {
    const question = getQuestionById(entry.questionId);
    if (question) return question;
  }

  // Fallback: cycle based on day of year
  const start = new Date(new Date().getFullYear(), 0, 0);
  const diff = new Date().getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  const published = getAllQuestions();
  return published[dayOfYear % published.length];
}

export function searchQuestions(query: string): Question[] {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) return [];

  return getAllQuestions().filter(q => {
    const searchable = [
      q.question.vi, q.question.en,
      q.explanation.vi, q.explanation.en,
      q.funFact.vi, q.funFact.en,
      ...q.vocabulary.map(v => `${v.word.vi} ${v.word.en}`),
      ...q.tags,
    ].join(" ").toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function getQuizByTopic(topicSlug: string): Quiz | undefined {
  return quizzes.find(q => q.topicSlug === topicSlug);
}
```

### `generateStaticParams` Usage

```typescript
// src/app/topic/[slug]/page.tsx
import { getTopics } from "@/lib/content";

export function generateStaticParams() {
  return getTopics().map(topic => ({
    slug: topic.slug,
  }));
}

// src/app/question/[id]/page.tsx
import { getAllQuestions } from "@/lib/content";

export function generateStaticParams() {
  return getAllQuestions().map(question => ({
    id: question.id,
  }));
}
```

---

## Supabase Migration Plan (Phase 7)

### Database Tables

| TypeScript Interface | Supabase Table | Notes |
|---------------------|---------------|-------|
| `Topic` | `topics` | Slug is primary key |
| `Question` | `questions` | ID is primary key, `topic_slug` is FK |
| `VocabularyEntry` | `vocabulary` | `question_id` is FK |
| `Experiment` | `experiments` | `question_id` is FK (1:1) |
| `Quiz` | `quizzes` | `topic_slug` is FK |
| `QuizQuestion` | `quiz_questions` | `quiz_id` is FK |
| `QuizOption` | `quiz_options` | `quiz_question_id` is FK |
| `DailyQuestionEntry` | `daily_questions` | `question_id` is FK |
| `UserProfile` | `profiles` | Auth user ID is FK |
| `ChildProfile` | `children` | `profile_id` is FK |
| `QuestionProgress` | `question_progress` | `child_id` + `question_id` composite |
| `QuizProgress` | `quiz_progress` | `child_id` + `quiz_id` composite |

### Migration Steps

1. **Create tables** matching the TypeScript interfaces.
2. **Handle BilingualText** — store as two columns: `name_vi`, `name_en` (or JSONB column).
3. **Seed database** from local TypeScript data files (write a migration script).
4. **Replace `content.ts`** functions with Supabase queries.
5. **Add loading/error states** to components (data is now async).
6. **Add Row Level Security** — public read, authenticated write.
7. **Keep local data files** as backup/seed data.

### BilingualText in Supabase

**Option A: Two columns (recommended for queries)**
```sql
CREATE TABLE questions (
  id TEXT PRIMARY KEY,
  question_vi TEXT NOT NULL,
  question_en TEXT NOT NULL,
  explanation_vi TEXT NOT NULL,
  explanation_en TEXT NOT NULL,
  -- ...
);
```

**Option B: JSONB column (simpler schema)**
```sql
CREATE TABLE questions (
  id TEXT PRIMARY KEY,
  question JSONB NOT NULL,  -- {"vi": "...", "en": "..."}
  explanation JSONB NOT NULL,
  -- ...
);
```

Recommendation: Option A for fields used in search/filtering, Option B for fields only displayed.

---

## Data Integrity Validation

### Validation Script (Run Before Committing Data)

```typescript
// scripts/validate-data.ts (future)

import { getTopics, getAllQuestions, getQuestionsByTopic } from "@/lib/content";
import { quizzes } from "@/data/quizzes";
import { dailyQuestions } from "@/data/daily-questions";

function validate() {
  const errors: string[] = [];
  const topics = getTopics();
  const allQuestions = getAllQuestions();
  const questionIds = new Set(allQuestions.map(q => q.id));

  // Check all topic slugs are unique
  const slugs = topics.map(t => t.slug);
  if (new Set(slugs).size !== slugs.length) {
    errors.push("Duplicate topic slugs found");
  }

  // Check all question IDs are unique
  if (questionIds.size !== allQuestions.length) {
    errors.push("Duplicate question IDs found");
  }

  // Check all questions reference valid topics
  for (const q of allQuestions) {
    if (!topics.find(t => t.slug === q.topicSlug)) {
      errors.push(`Question ${q.id} references non-existent topic: ${q.topicSlug}`);
    }
  }

  // Check related question IDs exist
  for (const q of allQuestions) {
    for (const relId of q.relatedQuestionIds) {
      if (!questionIds.has(relId)) {
        errors.push(`Question ${q.id} references non-existent related question: ${relId}`);
      }
    }
  }

  // Check daily questions reference valid question IDs
  for (const dq of dailyQuestions) {
    if (!questionIds.has(dq.questionId)) {
      errors.push(`Daily question for ${dq.date} references non-existent question: ${dq.questionId}`);
    }
  }

  // Check topic question counts match actual data
  for (const topic of topics) {
    const actual = getQuestionsByTopic(topic.slug).length;
    if (topic.questionCount !== actual) {
      errors.push(`Topic ${topic.slug} says ${topic.questionCount} questions but has ${actual}`);
    }
  }

  // Check BilingualText fields are non-empty
  for (const q of allQuestions) {
    if (!q.question.vi || !q.question.en) {
      errors.push(`Question ${q.id} has empty question text`);
    }
    if (!q.explanation.vi || !q.explanation.en) {
      errors.push(`Question ${q.id} has empty explanation`);
    }
  }

  if (errors.length > 0) {
    console.error("Data validation errors:");
    errors.forEach(e => console.error(`  ❌ ${e}`));
    process.exit(1);
  } else {
    console.log("✅ All data validation checks passed!");
  }
}

validate();
```

---

## Common Mistakes to Avoid

1. **Importing data directly in components.** Always use `src/lib/content.ts` as the abstraction layer. This makes the Supabase migration painless.

2. **Forgetting to update `questionCount` in topics.** When adding questions, update the topic's `questionCount` to match, or better yet, compute it from the actual data.

3. **Duplicate IDs.** `q-animals-001` used for two different questions will cause one to be invisible. IDs must be globally unique.

4. **Orphaned references.** A `relatedQuestionIds` pointing to `q-animals-099` that doesn't exist creates a broken link. Run the validation script.

5. **Missing vocabulary entries.** Every question needs 3–5 vocabulary entries. Don't skip them — they're part of the educational value.

6. **Using `as` to bypass type errors.** If TypeScript says a field is missing, add the field. Don't `as Question` the object — that hides bugs.

7. **One giant data file.** Don't put all questions in one file. Split by topic. Each file should be manageable (5–15 questions).

8. **Not sorting by `order`.** Data access functions must sort by the `order` field. If questions are returned in random order, the UI looks chaotic.

9. **Forgetting `status: "published"`.** Questions with `status: "draft"` should not appear in the app. Data access functions must filter on status.

10. **Inconsistent difficulty tagging.** A question about basic animal facts tagged as `"hard"` confuses filtering. Match difficulty to language complexity and concept abstractness.
