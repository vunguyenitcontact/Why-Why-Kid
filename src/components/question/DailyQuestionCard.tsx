"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Question } from "@/types/question";
import type { Topic } from "@/types/topic";

interface DailyQuestionCardProps {
  question: Question;
  topic?: Topic;
}

export default function DailyQuestionCard({ question, topic }: DailyQuestionCardProps) {
  const { showVi, showEn, mode } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-kid-xl)] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] p-5 shadow-lg border border-[#FDBA74]/30">
      {/* Decorative sparkles */}
      <div className="absolute top-3 right-4 text-2xl animate-pulse">✨</div>
      <div className="absolute bottom-4 left-4 text-lg opacity-30">🌟</div>

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">📅</span>
        <div>
          {showVi && (
            <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#C2410C]">
              Câu hỏi hôm nay
            </h2>
          )}
          {showEn && (
            <p className={`text-[#EA580C] ${mode === "bilingual" ? "text-xs" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#C2410C]"}`}>
              Question of the Day
            </p>
          )}
        </div>
      </div>

      {/* Topic badge */}
      {topic && (
        <span
          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-white font-medium mb-3"
          style={{ backgroundColor: topic.color }}
        >
          {topic.emoji}{" "}
          {mode === "en" ? topic.name.en : mode === "vi" ? topic.name.vi : `${topic.name.vi} / ${topic.name.en}`}
        </span>
      )}

      {/* Question */}
      {showVi && (
        <h3 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-xl)] text-[#7C2D12] mb-1 leading-snug">
          {question.question.vi}
        </h3>
      )}
      {showEn && (
        <p className={`mb-4 ${mode === "bilingual" ? "text-[length:var(--text-kid-sm)] text-[#9A3412] italic" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-xl)] text-[#7C2D12] mb-1 leading-snug"}`}>
          {question.question.en}
        </p>
      )}

      {/* Explanation preview */}
      {showVi && (
        <p className="text-[length:var(--text-kid-sm)] text-[#78716C] mb-4 line-clamp-2">
          {question.explanation.vi}
        </p>
      )}
      {!showVi && showEn && (
        <p className="text-[length:var(--text-kid-sm)] text-[#78716C] mb-4 line-clamp-2">
          {question.explanation.en}
        </p>
      )}

      {/* CTA */}
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href={`/question/${question.id}`}
          className="inline-flex items-center gap-2 bg-[#F97316] text-white font-[family-name:var(--font-display)] font-bold px-5 py-2.5 rounded-[var(--radius-kid)] text-[length:var(--text-kid-sm)] transition-all duration-200 hover:bg-[#EA580C] hover:shadow-md active:scale-95"
        >
          {mode === "en" ? "Read more" : mode === "vi" ? "Đọc thêm" : "Đọc thêm · Read more"}
          <span className="text-lg">→</span>
        </Link>
        <Link
          href="/daily"
          className="inline-flex items-center gap-1.5 text-sm text-[#7C3AED] font-[family-name:var(--font-display)] font-medium hover:text-[#6D28D9] transition-colors"
        >
          📅 {mode === "en" ? "Daily page" : mode === "vi" ? "Trang hôm nay" : "Trang hôm nay · Daily page"}
        </Link>
      </div>
    </div>
  );
}
