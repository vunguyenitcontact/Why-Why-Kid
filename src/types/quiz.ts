import type { BilingualText } from "./common";

export interface QuizOption {
  text: BilingualText;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  question: BilingualText;
  options: QuizOption[];
  explanation: BilingualText;
  sourceQuestionId?: string;
}

export interface Quiz {
  id: string;
  topicSlug: string;
  title: BilingualText;
  questions: QuizQuestion[];
}
