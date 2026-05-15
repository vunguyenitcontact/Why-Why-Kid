"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import SpeakButton from "@/components/SpeakButton";
import type { QuizQuestion } from "@/types/quiz";

interface QuizCardProps {
  quiz: QuizQuestion;
  topicColor?: string;
}

export default function QuizCard({ quiz, topicColor = "#F97316" }: QuizCardProps) {
  const { showVi, showEn, mode } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);

  const correctIndex = quiz.options.findIndex((o) => o.isCorrect);
  const isCorrect = selectedIndex === correctIndex;

  function handleSelect(index: number) {
    if (answered) return;
    setSelectedIndex(index);
    setAnswered(true);
  }

  function handleRetry() {
    setSelectedIndex(null);
    setAnswered(false);
  }

  /** Language-aware label */
  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  return (
    <section
      className="bg-white rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4 border-2 border-dashed"
      style={{ borderColor: `${topicColor}40` }}
      aria-label={mode === "en" ? "Quiz" : "Câu đố"}
    >
      {/* Header */}
      <h2
        className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] mb-4 flex items-center gap-2"
        style={{ color: topicColor }}
      >
        🧩 {label("Câu đố", "Quiz")}
      </h2>

      {/* Question */}
      <div className="mb-4">
        {showVi && (
          <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
            {quiz.question.vi}
          </p>
        )}
        {showEn && (
          <p
            className={`font-[family-name:var(--font-body)] ${
              mode === "bilingual"
                ? "text-sm text-[#6B7280] italic mt-1"
                : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug"
            }`}
          >
            {quiz.question.en}
          </p>
        )}
      </div>

      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-4" role="group" aria-label={label("Chọn đáp án", "Choose an answer")}>
        {quiz.options.map((option, i) => {
          const isThisCorrect = option.isCorrect;
          const isThisSelected = selectedIndex === i;

          let bgColor = "bg-[#F9FAFB]";
          let borderColor = "border-[#E5E7EB]";
          let ringClass = "";
          let emoji = "";
          let animationClass = "";

          if (answered) {
            if (isThisCorrect) {
              bgColor = "bg-[#ECFDF5]";
              borderColor = "border-[#10B981]";
              ringClass = "ring-2 ring-[#10B981]/30";
              emoji = "✅";
              animationClass = "animate-quiz-correct motion-reduce:animate-none";
            } else if (isThisSelected && !isThisCorrect) {
              bgColor = "bg-[#FFF1F2]";
              borderColor = "border-[#F87171]";
              ringClass = "ring-2 ring-[#F87171]/30";
              emoji = "❌";
              animationClass = "animate-quiz-wrong motion-reduce:animate-none";
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={answered}
              className={`
                w-full text-left p-4 rounded-[var(--radius-kid)] border-2
                transition-all duration-200 min-h-[52px]
                focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none
                ${bgColor} ${borderColor} ${ringClass} ${animationClass}
                ${
                  !answered
                    ? "hover:border-[#FDBA74] hover:bg-[#FFF7ED] hover:shadow-sm active:scale-[0.98] motion-reduce:active:scale-100"
                    : "cursor-default"
                }
              `}
              aria-label={mode === "en" ? option.text.en : option.text.vi}
              aria-pressed={answered && isThisSelected ? true : undefined}
            >
              <div className="flex items-center gap-3">
                {/* Letter badge */}
                <span
                  className={`
                    flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                    transition-colors duration-200
                    ${
                      answered && isThisCorrect
                        ? "bg-[#10B981] text-white"
                        : answered && isThisSelected
                          ? "bg-[#F87171] text-white"
                          : "bg-[#E5E7EB] text-[#6B7280]"
                    }
                  `}
                >
                  {answered && emoji ? emoji : String.fromCharCode(65 + i)}
                </span>

                {/* Option text */}
                <div className="flex-1 min-w-0">
                  {showVi && (
                    <span className="font-[family-name:var(--font-body)] text-[length:var(--text-kid-sm)] text-[#374151]">
                      {option.text.vi}
                    </span>
                  )}
                  {showEn && (
                    <span
                      className={`font-[family-name:var(--font-body)] ${
                        mode === "bilingual"
                          ? "text-xs text-[#9CA3AF] italic ml-1"
                          : "text-[length:var(--text-kid-sm)] text-[#374151]"
                      }`}
                    >
                      {mode === "bilingual" ? `(${option.text.en})` : option.text.en}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {answered && (
        <div
          className={`rounded-[var(--radius-kid)] p-4 ${
            isCorrect ? "bg-[#ECFDF5] border border-[#A7F3D0]" : "bg-[#FFF7ED] border border-[#FDBA74]"
          }`}
          role="status"
          aria-live="polite"
        >
          {/* Result emoji + message */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl" aria-hidden="true">{isCorrect ? "🎉" : "💪"}</span>
            <div>
              {showVi && (
                <p
                  className={`font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] ${
                    isCorrect ? "text-[#065F46]" : "text-[#9A3412]"
                  }`}
                >
                  {isCorrect ? "Giỏi quá!" : "Gần đúng rồi!"}
                </p>
              )}
              {showEn && (
                <p
                  className={`font-[family-name:var(--font-body)] ${
                    mode === "bilingual"
                      ? "text-xs italic"
                      : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)]"
                  } ${isCorrect ? "text-[#059669]" : "text-[#EA580C]"}`}
                >
                  {isCorrect ? "Great job!" : "Almost there!"}
                </p>
              )}
            </div>
          </div>

          {/* Learned message */}
          <div className="mb-3">
            {showVi && (
              <p className="text-sm text-[#374151] font-[family-name:var(--font-body)]">
                Giỏi quá! Con vừa học thêm một điều mới.
              </p>
            )}
            {showEn && (
              <p
                className={`font-[family-name:var(--font-body)] ${
                  mode === "bilingual" ? "text-xs text-[#6B7280] italic" : "text-sm text-[#374151]"
                }`}
              >
                Great job! You just learned something new.
              </p>
            )}
          </div>

          {/* Explanation */}
          <div className="bg-white/60 rounded-[var(--radius-kid)] p-3 mb-3">
            <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
              <p className="text-xs font-bold text-[#6B7280]">💡 {label("Giải thích", "Explanation")}:</p>
              <div className="flex flex-wrap items-center gap-1.5">
                {showVi && <SpeakButton text={quiz.explanation.vi} lang="vi-VN" size="sm" />}
                {showEn && <SpeakButton text={quiz.explanation.en} lang="en-US" size="sm" />}
              </div>
            </div>
            {showVi && <p className="text-sm text-[#374151]">{quiz.explanation.vi}</p>}
            {showEn && (
              <p className={`${mode === "bilingual" ? "text-xs text-[#9CA3AF] italic mt-1" : "text-sm text-[#374151]"}`}>
                {quiz.explanation.en}
              </p>
            )}
          </div>

          {/* Retry button */}
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-kid)]
              font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-sm)] text-white
              transition-all duration-200 hover:shadow-md active:scale-95
              motion-reduce:active:scale-100
              focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none
              min-h-[44px]"
            style={{ backgroundColor: topicColor }}
            aria-label={label("Thử lại", "Try again")}
          >
            🔄 {label("Thử lại", "Try again")}
          </button>
        </div>
      )}
    </section>
  );
}
