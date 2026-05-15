"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Question } from "@/types/question";
import type { Topic } from "@/types/topic";

interface TopicContentProps {
  topic: Topic;
  questions: Question[];
}

export default function TopicContent({ topic, questions }: TopicContentProps) {
  const { showVi, showEn, mode } = useLanguage();

  const topicName = mode === "en" ? topic.name.en : topic.name.vi;
  const topicSubName = mode === "bilingual" ? topic.name.en : undefined;
  const topicDesc = mode === "en" ? topic.description.en : topic.description.vi;
  const topicSubDesc = mode === "bilingual" ? topic.description.en : undefined;

  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  function diffLabel(d: string): string {
    if (d === "easy") return mode === "en" ? "⭐ Easy" : "⭐ Dễ";
    if (d === "medium") return mode === "en" ? "⭐⭐ Medium" : "⭐⭐ Vừa";
    return mode === "en" ? "⭐⭐⭐ Hard" : "⭐⭐⭐ Khó";
  }

  return (
    <>
      {/* Banner */}
      <section
        className="rounded-[var(--radius-kid-xl)] p-6 mb-6 mt-4"
        style={{ backgroundColor: topic.backgroundColor }}
      >
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#374151] mb-4 transition-colors">
          ← {label("Trang chủ", "Home")}
        </Link>
        <div className="flex items-center gap-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-4xl shadow-md"
            style={{ backgroundColor: `${topic.color}20` }}
          >
            {topic.emoji}
          </div>
          <div>
            <h1
              className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)]"
              style={{ color: topic.color }}
            >
              {topicName}
            </h1>
            {topicSubName && (
              <p className="text-[length:var(--text-kid-sm)] text-[#6B7280]">{topicSubName}</p>
            )}
            <p className="text-[length:var(--text-kid-sm)] text-[#9CA3AF] mt-1">{topicDesc}</p>
            {topicSubDesc && (
              <p className="text-xs text-[#D1D5DB] mt-0.5 italic">{topicSubDesc}</p>
            )}
          </div>
        </div>
      </section>

      {/* Question list */}
      <section>
        <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-4 flex items-center gap-2">
          <span>❓</span> {label("Câu hỏi", "Questions")}
          <span className="text-sm font-normal text-[#9CA3AF]">({questions.length})</span>
        </h2>
        <div className="flex flex-col gap-3">
          {questions.map((q, i) => (
            <Link
              key={q.id}
              href={`/question/${q.id}`}
              className="block bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-md transition-all duration-200 hover:scale-[1.01] hover:shadow-lg active:scale-[0.99] border border-transparent hover:border-[#FDBA74]/30"
            >
              <div className="flex items-start gap-3">
                <span
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ backgroundColor: topic.color }}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  {showVi && (
                    <h3 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
                      {q.question.vi}
                    </h3>
                  )}
                  {showEn && (
                    <p className={mode === "bilingual" ? "text-sm text-[#9CA3AF] mt-0.5 italic" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug"}>
                      {q.question.en}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#6B7280]">
                      {diffLabel(q.difficulty)}
                    </span>
                    <span className="text-xs text-[#D1D5DB]">
                      {q.vocabulary.length} {mode === "en" ? "words" : "từ vựng"}
                    </span>
                  </div>
                </div>
                <span className="text-[#D1D5DB] text-lg flex-shrink-0">→</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
