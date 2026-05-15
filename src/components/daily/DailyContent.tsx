"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import SpeakButton from "@/components/SpeakButton";
import IllustrationCard from "@/components/IllustrationCard";
import type { Question } from "@/types/question";
import type { Topic } from "@/types/topic";

interface DailyContentProps {
  question: Question;
  topic: Topic | undefined;
  relatedQuestions: Question[];
  relatedTopics: (Topic | undefined)[];
}

/** Mock streak data — no real persistence */
const MOCK_STREAK = 3;
const MOCK_WEEK: boolean[] = [true, true, true, false, false, false, false];
const DAY_LABELS_VI = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
const DAY_LABELS_EN = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function DailyContent({
  question,
  topic,
  relatedQuestions,
  relatedTopics,
}: DailyContentProps) {
  const { showVi, showEn, mode } = useLanguage();

  /** Language-aware label */
  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  const difficultyLabel = {
    easy: { vi: "Dễ", en: "Easy", color: "#10B981" },
    medium: { vi: "Trung bình", en: "Medium", color: "#F59E0B" },
    hard: { vi: "Khó", en: "Hard", color: "#EF4444" },
  }[question.difficulty];

  return (
    <>
      {/* Streak + Weekly Tracker */}
      <section className="mb-6">
        {/* Streak banner */}
        <div className="bg-gradient-to-r from-[#FDF4FF] to-[#FAF5FF] rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E9D5FF] mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl" aria-hidden="true">🔥</span>
            <div>
              {showVi && (
                <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#7C3AED]">
                  {MOCK_STREAK} ngày tò mò liên tiếp
                </p>
              )}
              {showEn && (
                <p
                  className={`font-[family-name:var(--font-body)] ${
                    mode === "bilingual"
                      ? "text-xs text-[#8B5CF6] italic"
                      : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#7C3AED]"
                  }`}
                >
                  {MOCK_STREAK} curious days in a row
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Weekly curiosity tracker */}
        <div className="bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E5E7EB]">
          <p className="text-xs text-[#6B7280] font-[family-name:var(--font-body)] font-medium mb-3">
            {label("Tuần khám phá của bạn", "Your curiosity week")}
          </p>
          <div className="flex items-center justify-between gap-1.5">
            {MOCK_WEEK.map((done, i) => {
              const dayLabel = mode === "en" ? DAY_LABELS_EN[i] : DAY_LABELS_VI[i];
              return (
                <div key={i} className="flex flex-col items-center gap-1">
                  <div
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                      done
                        ? "bg-[#7C3AED] text-white shadow-md"
                        : "bg-[#F3F4F6] text-[#9CA3AF] border-2 border-dashed border-[#D1D5DB]"
                    }`}
                    aria-label={`${dayLabel}: ${done ? label("Đã học", "Completed") : label("Chưa học", "Not yet")}`}
                  >
                    {done ? "⭐" : ""}
                  </div>
                  <span className="text-[10px] text-[#9CA3AF] font-medium">{dayLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Today's Question Card */}
      <section className="relative overflow-hidden rounded-[var(--radius-kid-xl)] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] p-5 sm:p-6 shadow-lg border border-[#FDBA74]/30 mb-6">
        {/* Decorative */}
        <div className="absolute top-3 right-4 text-2xl" aria-hidden="true">✨</div>
        <div className="absolute bottom-4 left-4 text-lg opacity-30" aria-hidden="true">🌟</div>

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-3xl" aria-hidden="true">📅</span>
          <div>
            {showVi && (
              <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#C2410C]">
                Câu hỏi hôm nay
              </h1>
            )}
            {showEn && (
              <p
                className={`text-[#EA580C] ${
                  mode === "bilingual"
                    ? "text-sm"
                    : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#C2410C]"
                }`}
              >
                Today&apos;s Question
              </p>
            )}
          </div>
        </div>

        {/* Badges row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {/* Topic badge */}
          {topic && (
            <span
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-white font-medium"
              style={{ backgroundColor: topic.color }}
            >
              {topic.emoji}{" "}
              {mode === "en" ? topic.name.en : mode === "vi" ? topic.name.vi : `${topic.name.vi} / ${topic.name.en}`}
            </span>
          )}

          {/* Difficulty badge */}
          <span
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium text-white"
            style={{ backgroundColor: difficultyLabel.color }}
          >
            {mode === "en" ? difficultyLabel.en : mode === "vi" ? difficultyLabel.vi : `${difficultyLabel.vi} / ${difficultyLabel.en}`}
          </span>

          {/* Age badge */}
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-[#E0F2FE] text-[#0E7490] font-medium">
            👶 {question.ageRange.min}–{question.ageRange.max} {label("tuổi", "years")}
          </span>
        </div>

        {/* Illustration */}
        <div className="mb-4">
          <IllustrationCard question={question} topic={topic} variant="hero" priority />
        </div>

        {/* Question text */}
        {showVi && (
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-xl)] text-[#7C2D12] mb-1 leading-snug">
            {question.question.vi}
          </h2>
        )}
        {showEn && (
          <p
            className={`leading-snug ${
              mode === "bilingual"
                ? "text-[length:var(--text-kid-sm)] text-[#9A3412] italic mb-2"
                : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-xl)] text-[#7C2D12] mb-1"
            }`}
          >
            {question.question.en}
          </p>
        )}

        {/* Listen-to-question buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-4 mt-2">
          {showVi && <SpeakButton text={question.question.vi} lang="vi-VN" size="sm" />}
          {showEn && <SpeakButton text={question.question.en} lang="en-US" size="sm" />}
        </div>

        {/* Answer preview */}
        {showVi && (
          <p className="text-[length:var(--text-kid-sm)] text-[#78716C] mb-4 line-clamp-3 font-[family-name:var(--font-body)]">
            {question.explanation.vi}
          </p>
        )}
        {!showVi && showEn && (
          <p className="text-[length:var(--text-kid-sm)] text-[#78716C] mb-4 line-clamp-3 font-[family-name:var(--font-body)]">
            {question.explanation.en}
          </p>
        )}

        {/* CTA button */}
        <Link
          href={`/question/${question.id}`}
          className="inline-flex items-center gap-2 bg-[#F97316] text-white
            font-[family-name:var(--font-display)] font-bold
            px-6 py-3 rounded-[var(--radius-kid)] text-[length:var(--text-kid-base)]
            transition-all duration-200 hover:bg-[#EA580C] hover:shadow-lg
            active:scale-95 motion-reduce:active:scale-100
            focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none
            min-h-[48px]"
        >
          {label("Đọc câu trả lời", "Read the answer")}
          <span className="text-lg" aria-hidden="true">→</span>
        </Link>
      </section>

      {/* Explore More */}
      {relatedQuestions.length > 0 && (
        <section className="mb-8">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-4 flex items-center gap-2">
            🧭 {label("Khám phá thêm", "Explore more")}
          </h2>
          <div className="flex flex-col gap-3">
            {relatedQuestions.map((rq, i) => {
              const rTopic = relatedTopics[i];
              return (
                <Link
                  key={rq.id}
                  href={`/question/${rq.id}`}
                  className="block bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E5E7EB]
                    transition-all duration-200 hover:shadow-md hover:scale-[1.01]
                    active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100
                    focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none"
                >
                  {/* Topic badge */}
                  {rTopic && (
                    <span
                      className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white font-medium mb-2"
                      style={{ backgroundColor: rTopic.color }}
                    >
                      {rTopic.emoji}{" "}
                      {mode === "en"
                        ? rTopic.name.en
                        : mode === "vi"
                          ? rTopic.name.vi
                          : `${rTopic.name.vi} / ${rTopic.name.en}`}
                    </span>
                  )}

                  {/* Question text */}
                  {showVi && (
                    <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
                      {rq.question.vi}
                    </p>
                  )}
                  {showEn && (
                    <p
                      className={`font-[family-name:var(--font-body)] ${
                        mode === "bilingual"
                          ? "text-sm text-[#6B7280] italic mt-0.5"
                          : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug"
                      }`}
                    >
                      {rq.question.en}
                    </p>
                  )}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Back to Home */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#374151] transition-colors font-[family-name:var(--font-display)] font-medium"
        >
          ← {label("Quay về trang chủ", "Back to home")}
        </Link>
      </div>
    </>
  );
}
