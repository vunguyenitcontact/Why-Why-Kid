import type {
  BilingualText,
  AgeRange,
  Difficulty,
  ContentStatus,
  ImageRef,
  AudioRef,
} from "./common";
import type { QuizQuestion } from "./quiz";

export interface VocabularyEntry {
  id: string;
  word: BilingualText;
  definition: BilingualText;
  example: BilingualText;
  pronunciation?: BilingualText;
}

export interface Experiment {
  title: BilingualText;
  materials: BilingualText[];
  steps: BilingualText[];
  safetyNote: BilingualText;
  whatHappens: BilingualText;
  estimatedMinutes: number;
  requiresSupervision: boolean;
}

export interface Question {
  id: string;
  topicSlug: string;
  question: BilingualText;
  explanation: BilingualText;
  story: BilingualText;
  funFact: BilingualText;
  vocabulary: VocabularyEntry[];
  experiment?: Experiment;
  quiz?: QuizQuestion;
  illustration: ImageRef;
  audio?: {
    explanation?: AudioRef;
    story?: AudioRef;
    funFact?: AudioRef;
  };
  /** Phase 7 — flat optional override fields. Take precedence over `illustration` / `audio`. */
  imageUrl?: string;
  imageAltVi?: string;
  imageAltEn?: string;
  imagePrompt?: string;
  audioVi?: string;
  audioEn?: string;
  storyAudioVi?: string;
  storyAudioEn?: string;
  ageRange: AgeRange;
  difficulty: Difficulty;
  tags: string[];
  relatedQuestionIds: string[];
  status: ContentStatus;
  order: number;
}
