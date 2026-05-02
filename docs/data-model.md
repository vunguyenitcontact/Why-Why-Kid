# Data Model: Vì Sao Nhỉ? / Why Why Kids

> This document defines all TypeScript interfaces, data structures, and file organization for the app's content.

---

## 1. Common Types

```typescript
// src/types/common.ts

/** Bilingual content — every user-facing string uses this shape */
export interface BilingualText {
  vi: string;
  en: string;
}

/** Language display modes */
export type LanguageMode = "vi" | "en" | "bilingual";

/** Age range for content targeting */
export interface AgeRange {
  min: number; // e.g., 4
  max: number; // e.g., 10
}

/** Difficulty level */
export type Difficulty = "easy" | "medium" | "hard";

/** Content status for editorial workflow */
export type ContentStatus = "draft" | "review" | "published";

/** Image reference */
export interface ImageRef {
  src: string;          // Path relative to /public, e.g., "/images/questions/q-animals-001.webp"
  alt: BilingualText;   // Accessible alt text in both languages
  width: number;
  height: number;
}

/** Audio reference (future — Phase 5+) */
export interface AudioRef {
  vi?: string;  // Path to Vietnamese audio file
  en?: string;  // Path to English audio file
}
```

---

## 2. Topic

```typescript
// src/types/topic.ts

import { BilingualText, ImageRef } from "./common";

export interface Topic {
  /** Unique identifier, used in URLs: "animals", "space", "human-body" */
  slug: string;

  /** Display name */
  name: BilingualText;

  /** Short description for topic cards */
  description: BilingualText;

  /** Emoji icon for quick visual identification */
  emoji: string;

  /** Topic color for theming (hex code) */
  color: string;

  /** Background color for topic pages (hex code) */
  backgroundColor: string;

  /** Icon image for topic cards */
  icon: ImageRef;

  /** Display order (lower = first) */
  order: number;

  /** Number of questions in this topic (computed or manual) */
  questionCount: number;
}
```

### Example Data

```typescript
// src/data/topics.ts

import { Topic } from "@/types/topic";

export const topics: Topic[] = [
  {
    slug: "animals",
    name: { vi: "Động vật", en: "Animals" },
    description: {
      vi: "Khám phá thế giới động vật kỳ thú!",
      en: "Explore the amazing world of animals!"
    },
    emoji: "🐾",
    color: "#F78C6B",
    backgroundColor: "#FFF3ED",
    icon: {
      src: "/images/topics/topic-icon-animals.svg",
      alt: { vi: "Biểu tượng động vật", en: "Animals icon" },
      width: 120,
      height: 120,
    },
    order: 1,
    questionCount: 5,
  },
  // ... more topics
];
```

---

## 3. Question

```typescript
// src/types/question.ts

import {
  BilingualText,
  AgeRange,
  Difficulty,
  ContentStatus,
  ImageRef,
  AudioRef,
} from "./common";

export interface Question {
  /** Unique identifier: "q-animals-001" */
  id: string;

  /** Reference to parent topic slug */
  topicSlug: string;

  /** The question itself */
  question: BilingualText;

  /** Short explanation (50–100 words per language) */
  explanation: BilingualText;

  /** Story or analogy to make the concept relatable */
  story: BilingualText;

  /** Fun fact — one surprising detail */
  funFact: BilingualText;

  /** Vocabulary words related to this question */
  vocabulary: VocabularyEntry[];

  /** Optional mini experiment */
  experiment?: Experiment;

  /** Quiz questions for this topic (can be shared across questions) */
  quizQuestionIds?: string[];

  /** Illustration for this question */
  illustration: ImageRef;

  /** Pre-generated audio files (future) */
  audio?: {
    explanation?: AudioRef;
    story?: AudioRef;
    funFact?: AudioRef;
  };

  /** Target age range */
  ageRange: AgeRange;

  /** Difficulty level */
  difficulty: Difficulty;

  /** Tags for search and filtering */
  tags: string[];

  /** Related question IDs */
  relatedQuestionIds: string[];

  /** Editorial status */
  status: ContentStatus;

  /** Display order within the topic */
  order: number;
}
```

---

## 4. Vocabulary

```typescript
// src/types/vocabulary.ts (part of question.ts)

import { BilingualText } from "./common";

export interface VocabularyEntry {
  /** Unique identifier: "vocab-photosynthesis" */
  id: string;

  /** The word itself */
  word: BilingualText;

  /** Simple definition */
  definition: BilingualText;

  /** Example sentence using the word */
  example: BilingualText;

  /** Phonetic pronunciation guide (not IPA — simplified for children) */
  pronunciation?: BilingualText;

  /** Related question IDs (for cross-referencing) */
  relatedQuestionIds?: string[];
}
```

### Example Data

```typescript
// Inside a question data file

vocabulary: [
  {
    id: "vocab-photosynthesis",
    word: { vi: "quang hợp", en: "photosynthesis" },
    definition: {
      vi: "Quá trình cây xanh dùng ánh sáng mặt trời để tạo thức ăn.",
      en: "The process plants use to turn sunlight into food."
    },
    example: {
      vi: "Cây xanh cần ánh sáng để quang hợp.",
      en: "Plants need sunlight for photosynthesis."
    },
    pronunciation: {
      vi: "kwang hợp",
      en: "foh-toh-SIN-thuh-sis"
    },
  },
],
```

---

## 5. Experiment

```typescript
// src/types/experiment.ts (or part of question.ts)

import { BilingualText } from "./common";

export interface Experiment {
  /** Experiment title */
  title: BilingualText;

  /** List of materials needed */
  materials: BilingualText[];

  /** Step-by-step instructions */
  steps: BilingualText[];

  /** Safety note (always required) */
  safetyNote: BilingualText;

  /** What happens and why — the scientific explanation */
  whatHappens: BilingualText;

  /** Estimated time in minutes */
  estimatedMinutes: number;

  /** Adult supervision required (always true for safety) */
  requiresSupervision: boolean;
}
```

### Example Data

```typescript
experiment: {
  title: {
    vi: "Thí nghiệm: Tại sao bầu trời có màu xanh?",
    en: "Experiment: Why is the sky blue?"
  },
  materials: [
    { vi: "Một ly nước trong", en: "A clear glass of water" },
    { vi: "Một ít sữa", en: "A small amount of milk" },
    { vi: "Đèn pin", en: "A flashlight" },
  ],
  steps: [
    {
      vi: "Đổ nước vào ly.",
      en: "Fill the glass with water."
    },
    {
      vi: "Thêm vài giọt sữa vào nước và khuấy đều.",
      en: "Add a few drops of milk and stir."
    },
    {
      vi: "Tắt đèn phòng. Chiếu đèn pin qua ly nước.",
      en: "Turn off the room lights. Shine the flashlight through the water."
    },
    {
      vi: "Quan sát! Nước sẽ có màu xanh nhạt!",
      en: "Look! The water will look slightly blue!"
    },
  ],
  safetyNote: {
    vi: "Nhờ bố mẹ giúp bạn nhé! Cẩn thận không đổ nước.",
    en: "Ask a grown-up to help! Be careful not to spill the water."
  },
  whatHappens: {
    vi: "Các hạt sữa nhỏ trong nước tán xạ ánh sáng xanh, giống như bầu khí quyển tán xạ ánh sáng mặt trời!",
    en: "The tiny milk particles scatter blue light, just like the atmosphere scatters sunlight!"
  },
  estimatedMinutes: 5,
  requiresSupervision: true,
},
```

---

## 6. Quiz

```typescript
// src/types/quiz.ts

import { BilingualText } from "./common";

export interface Quiz {
  /** Unique identifier: "quiz-animals" */
  id: string;

  /** Topic slug this quiz belongs to */
  topicSlug: string;

  /** Quiz title */
  title: BilingualText;

  /** Quiz questions */
  questions: QuizQuestion[];
}

export interface QuizQuestion {
  /** Unique identifier: "qq-animals-001" */
  id: string;

  /** The question text */
  question: BilingualText;

  /** Answer options (3–4 options) */
  options: QuizOption[];

  /** Explanation shown after answering */
  explanation: BilingualText;

  /** Reference to the source question ID (links to the full question page) */
  sourceQuestionId?: string;
}

export interface QuizOption {
  /** Option text */
  text: BilingualText;

  /** Whether this is the correct answer */
  isCorrect: boolean;
}
```

### Example Data

```typescript
// src/data/quizzes.ts

import { Quiz } from "@/types/quiz";

export const quizzes: Quiz[] = [
  {
    id: "quiz-animals",
    topicSlug: "animals",
    title: {
      vi: "Trắc nghiệm: Động vật",
      en: "Quiz: Animals"
    },
    questions: [
      {
        id: "qq-animals-001",
        question: {
          vi: "Tại sao mèo kêu gừ gừ?",
          en: "Why do cats purr?"
        },
        options: [
          {
            text: {
              vi: "Vì chúng vui và thoải mái",
              en: "Because they are happy and comfortable"
            },
            isCorrect: true,
          },
          {
            text: {
              vi: "Vì chúng đang đói",
              en: "Because they are hungry"
            },
            isCorrect: false,
          },
          {
            text: {
              vi: "Vì chúng đang giận",
              en: "Because they are angry"
            },
            isCorrect: false,
          },
        ],
        explanation: {
          vi: "Mèo kêu gừ gừ khi chúng cảm thấy vui vẻ, thoải mái, và an toàn. Đôi khi mèo cũng kêu gừ gừ để tự chữa lành!",
          en: "Cats purr when they feel happy, comfortable, and safe. Sometimes cats also purr to heal themselves!"
        },
        sourceQuestionId: "q-animals-001",
      },
      // ... more quiz questions
    ],
  },
  // ... more quizzes
];
```

---

## 7. Daily Question

```typescript
// src/types/daily-question.ts

export interface DailyQuestionEntry {
  /** Date string in YYYY-MM-DD format */
  date: string;

  /** Reference to a question ID */
  questionId: string;
}
```

### Example Data

```typescript
// src/data/daily-questions.ts

import { DailyQuestionEntry } from "@/types/daily-question";

export const dailyQuestions: DailyQuestionEntry[] = [
  { date: "2026-05-01", questionId: "q-animals-001" },
  { date: "2026-05-02", questionId: "q-space-001" },
  { date: "2026-05-03", questionId: "q-human-body-001" },
  // ... more entries
  // When entries run out, cycle back to the beginning
];
```

### Rotation Logic

```typescript
// src/lib/content.ts

export function getDailyQuestion(): Question {
  const today = new Date().toISOString().split("T")[0]; // "2026-05-01"

  // Find today's entry
  const entry = dailyQuestions.find(dq => dq.date === today);

  if (entry) {
    return getQuestionById(entry.questionId)!;
  }

  // Fallback: cycle based on day of year
  const dayOfYear = getDayOfYear(new Date());
  const allQuestions = getAllQuestions();
  const index = dayOfYear % allQuestions.length;
  return allQuestions[index];
}
```

---

## 8. Parent Dashboard (Mock Data for MVP)

```typescript
// src/types/parent-dashboard.ts

import { BilingualText } from "./common";

/** Mock data for parent dashboard — no real tracking in MVP */
export interface ParentDashboardData {
  /** Summary of today's activity */
  todaySummary: {
    questionsExplored: number;
    topicsVisited: string[];        // topic slugs
    quizzesTaken: number;
    quizAverageScore: number;       // 0–100
    timeSpentMinutes: number;
  };

  /** Recent activity log */
  recentActivity: ActivityEntry[];

  /** Favorite topics based on visit frequency */
  favoriteTopics: FavoriteTopicEntry[];

  /** Weekly summary */
  weeklySummary: {
    totalQuestions: number;
    totalQuizzes: number;
    averageScore: number;
    mostExploredTopic: BilingualText;
  };
}

export interface ActivityEntry {
  /** Timestamp */
  timestamp: string;

  /** Type of activity */
  type: "question_viewed" | "quiz_taken" | "experiment_started";

  /** Reference to the content */
  contentId: string;

  /** Display title */
  title: BilingualText;

  /** Topic slug */
  topicSlug: string;

  /** Quiz score (if type is quiz_taken) */
  score?: number;
}

export interface FavoriteTopicEntry {
  topicSlug: string;
  visitCount: number;
  lastVisited: string;
}
```

### Mock Data

```typescript
// src/data/parent-dashboard-mock.ts

import { ParentDashboardData } from "@/types/parent-dashboard";

export const mockParentDashboard: ParentDashboardData = {
  todaySummary: {
    questionsExplored: 4,
    topicsVisited: ["animals", "space"],
    quizzesTaken: 1,
    quizAverageScore: 75,
    timeSpentMinutes: 15,
  },
  recentActivity: [
    {
      timestamp: "2026-05-01T10:30:00",
      type: "question_viewed",
      contentId: "q-animals-001",
      title: {
        vi: "Tại sao mèo kêu gừ gừ?",
        en: "Why do cats purr?"
      },
      topicSlug: "animals",
    },
    {
      timestamp: "2026-05-01T10:35:00",
      type: "quiz_taken",
      contentId: "quiz-animals",
      title: {
        vi: "Trắc nghiệm: Động vật",
        en: "Quiz: Animals"
      },
      topicSlug: "animals",
      score: 75,
    },
    {
      timestamp: "2026-05-01T10:45:00",
      type: "question_viewed",
      contentId: "q-space-001",
      title: {
        vi: "Tại sao Mặt Trăng thay đổi hình dạng?",
        en: "Why does the Moon change shape?"
      },
      topicSlug: "space",
    },
  ],
  favoriteTopics: [
    { topicSlug: "animals", visitCount: 12, lastVisited: "2026-05-01" },
    { topicSlug: "space", visitCount: 8, lastVisited: "2026-05-01" },
    { topicSlug: "human-body", visitCount: 5, lastVisited: "2026-04-30" },
  ],
  weeklySummary: {
    totalQuestions: 18,
    totalQuizzes: 4,
    averageScore: 80,
    mostExploredTopic: {
      vi: "Động vật",
      en: "Animals"
    },
  },
};
```

---

## 9. Future: User Progress (Phase 7+)

```typescript
// src/types/user-progress.ts (for Phase 7 — Supabase)

export interface UserProfile {
  id: string;                       // Supabase auth user ID (parent)
  email: string;
  children: ChildProfile[];
  createdAt: string;
  settings: UserSettings;
}

export interface ChildProfile {
  id: string;
  name: string;                     // First name only, for display
  age: number;
  preferredLanguage: LanguageMode;
  avatarEmoji: string;              // Child picks an emoji avatar
}

export interface UserSettings {
  defaultLanguage: LanguageMode;
  audioAutoplay: boolean;           // Always false by default
  narrationSpeed: number;           // 0.5 to 1.5
}

export interface QuestionProgress {
  childId: string;
  questionId: string;
  viewedAt: string;
  audioListened: boolean;
  experimentStarted: boolean;
}

export interface QuizProgress {
  childId: string;
  quizId: string;
  completedAt: string;
  score: number;
  answers: Record<string, string>;  // questionId → selected optionIndex
}

export interface Bookmark {
  childId: string;
  questionId: string;
  bookmarkedAt: string;
}
```

---

## 10. Data File Index

### MVP Files (Phase 1–6)

| File | Contains | Type |
|------|----------|------|
| `src/types/common.ts` | BilingualText, LanguageMode, AgeRange, etc. | Types |
| `src/types/topic.ts` | Topic interface | Types |
| `src/types/question.ts` | Question, VocabularyEntry, Experiment | Types |
| `src/types/quiz.ts` | Quiz, QuizQuestion, QuizOption | Types |
| `src/types/daily-question.ts` | DailyQuestionEntry | Types |
| `src/types/parent-dashboard.ts` | ParentDashboardData, ActivityEntry | Types |
| `src/data/topics.ts` | Array of all topics | Data |
| `src/data/questions/animals.ts` | Animal questions | Data |
| `src/data/questions/space.ts` | Space questions | Data |
| `src/data/questions/human-body.ts` | Human body questions | Data |
| `src/data/questions/nature.ts` | Nature questions | Data |
| `src/data/questions/weather.ts` | Weather questions | Data |
| `src/data/questions/food.ts` | Food questions | Data |
| `src/data/questions/emotions.ts` | Emotion questions | Data |
| `src/data/questions/daily-life.ts` | Daily life questions | Data |
| `src/data/quizzes.ts` | All quizzes | Data |
| `src/data/daily-questions.ts` | Daily question rotation | Data |
| `src/data/parent-dashboard-mock.ts` | Mock parent dashboard data | Data |
| `src/lib/content.ts` | Data access functions | Logic |

### Future Files (Phase 7+)

| File | Contains | Type |
|------|----------|------|
| `src/types/user-progress.ts` | UserProfile, ChildProfile, Progress | Types |
| `src/lib/supabase.ts` | Supabase client initialization | Logic |
| `src/lib/auth.ts` | Authentication helpers | Logic |
| `src/lib/progress.ts` | Progress tracking functions | Logic |

---

## 11. Data Validation Rules

### Question ID Format
- Pattern: `q-{topicSlug}-{3-digit-number}`
- Examples: `q-animals-001`, `q-space-012`, `q-human-body-003`

### Quiz Question ID Format
- Pattern: `qq-{topicSlug}-{3-digit-number}`
- Examples: `qq-animals-001`, `qq-space-003`

### Vocabulary ID Format
- Pattern: `vocab-{kebab-case-word}`
- Examples: `vocab-photosynthesis`, `vocab-gravity`

### Quiz ID Format
- Pattern: `quiz-{topicSlug}`
- Examples: `quiz-animals`, `quiz-space`

### Topic Slug Rules
- Lowercase, kebab-case
- Must match a folder/file name in `src/data/questions/`
- Examples: `animals`, `space`, `human-body`, `daily-life`

### BilingualText Validation
- Both `vi` and `en` fields must be non-empty strings
- Vietnamese text must contain proper diacritics
- Neither field should be a direct translation of the other (both should feel natural)
