import type {
  BilingualText,
  AgeRange,
  Difficulty,
  ContentStatus,
  ImageRef,
  AudioRef,
} from "./common";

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
