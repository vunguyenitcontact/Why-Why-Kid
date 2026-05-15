import { topics } from "@/data/topics";
import { animalQuestions } from "@/data/questions/animals";
import { spaceQuestions } from "@/data/questions/space";
import { humanBodyQuestions } from "@/data/questions/human-body";
import { natureQuestions } from "@/data/questions/nature";
import { weatherQuestions } from "@/data/questions/weather";
import { foodQuestions } from "@/data/questions/food";
import { emotionsQuestions } from "@/data/questions/emotions";
import { dailyLifeQuestions } from "@/data/questions/daily-life";
import { dailyQuestions } from "@/data/daily-questions";

import type { Topic } from "@/types/topic";
import type { Question } from "@/types/question";

const allQuestions: Question[] = [
  ...animalQuestions,
  ...spaceQuestions,
  ...humanBodyQuestions,
  ...natureQuestions,
  ...weatherQuestions,
  ...foodQuestions,
  ...emotionsQuestions,
  ...dailyLifeQuestions,
];

export function getTopics(): Topic[] {
  return [...topics].sort((a, b) => a.order - b.order);
}

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getQuestionsByTopic(topicSlug: string): Question[] {
  return allQuestions
    .filter((q) => q.topicSlug === topicSlug && q.status === "published")
    .sort((a, b) => a.order - b.order);
}

export function getQuestionById(id: string): Question | undefined {
  return allQuestions.find((q) => q.id === id);
}

export function getAllQuestions(): Question[] {
  return allQuestions.filter((q) => q.status === "published");
}

export function getDailyQuestion(): Question {
  const today = new Date().toISOString().split("T")[0];
  const entry = dailyQuestions.find((dq) => dq.date === today);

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

  return getAllQuestions().filter((q) => {
    const topic = getTopicBySlug(q.topicSlug);
    const searchable = [
      q.question.vi, q.question.en,
      q.explanation.vi, q.explanation.en,
      q.funFact.vi, q.funFact.en,
      ...q.vocabulary.map((v) => `${v.word.vi} ${v.word.en}`),
      ...q.tags,
      topic?.name.vi ?? "", topic?.name.en ?? "",
      q.topicSlug,
    ].join(" ").toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

/** Get related questions from the same topic, excluding the given question */
export function getRelatedQuestions(questionId: string, limit: number = 3): Question[] {
  const question = getQuestionById(questionId);
  if (!question) return [];

  return getQuestionsByTopic(question.topicSlug)
    .filter((q) => q.id !== questionId)
    .slice(0, limit);
}
