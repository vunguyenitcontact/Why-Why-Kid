"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { searchKnowledge } from "@/lib/searchKnowledge";
import { buildSourceBasedAnswer } from "@/lib/sourceAnswer";
import type { Topic } from "@/types/topic";

interface AskContentProps {
  topics: Topic[];
}

const MIN_QUERY_LENGTH = 2;

export default function AskContent({ topics }: AskContentProps) {
  const { mode, showVi, showEn } = useLanguage();

  const [draft, setDraft] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [topicFilter, setTopicFilter] = useState<string>("");

  /** Language-aware label */
  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  const hasSubmitted = submitted.trim().length >= MIN_QUERY_LENGTH;

  const { results, answer } = useMemo(() => {
    if (!hasSubmitted) {
      return { results: [], answer: null };
    }
    const r = searchKnowledge(submitted, {
      topic: topicFilter || undefined,
      limit: 5,
    });
    const a = buildSourceBasedAnswer(submitted, r, mode);
    return { results: r, answer: a };
  }, [hasSubmitted, submitted, topicFilter, mode]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(draft);
  }

  function handleReset() {
    setDraft("");
    setSubmitted("");
    setTopicFilter("");
  }

  const placeholder =
    mode === "en"
      ? "What do you want to ask today?"
      : mode === "vi"
        ? "Con muốn hỏi gì hôm nay?"
        : "Con muốn hỏi gì hôm nay? · What do you want to ask today?";

  return (
    <>
      {/* Header */}
      <section className="mb-6 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#FDE68A] to-[#F59E0B] shadow-md mb-3">
          <span className="text-3xl" aria-hidden="true">🦉</span>
        </div>
        {showVi && (
          <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#F97316] leading-tight">
            Hỏi Cú Con
          </h1>
        )}
        {showEn && (
          <p
            className={
              mode === "bilingual"
                ? "text-[length:var(--text-kid-base)] text-[#6B7280] font-[family-name:var(--font-body)] italic"
                : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#F97316] leading-tight"
            }
          >
            Ask WhyBot
          </p>
        )}
        <p className="mt-2 text-sm text-[#78716C] font-[family-name:var(--font-body)] max-w-md mx-auto">
          {label(
            "Cú Con chỉ trả lời từ những cuốn sách đã được kiểm duyệt trong thư viện của ứng dụng.",
            "WhyBot only answers from books in our approved local library."
          )}
        </p>
      </section>

      {/* Ask form */}
      <form onSubmit={handleSubmit} className="mb-6">
        <label htmlFor="ask-input" className="sr-only">
          {label("Câu hỏi của con", "Your question")}
        </label>
        <div className="relative flex items-center mb-3">
          <span
            className="absolute left-4 text-xl pointer-events-none"
            aria-hidden="true"
          >
            ❓
          </span>
          <input
            id="ask-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={placeholder}
            className="w-full pl-12 pr-4 py-4 rounded-[var(--radius-kid-lg)]
              bg-white border-2 border-[#FDE68A]
              font-[family-name:var(--font-body)] text-[length:var(--text-kid-base)] text-[#374151]
              placeholder:text-[#9CA3AF] placeholder:text-sm
              transition-all duration-200
              focus:border-[#F59E0B] focus:ring-2 focus:ring-[#FBBF24]/30 focus:outline-none
              shadow-sm hover:shadow-md min-h-[56px]"
            autoComplete="off"
            maxLength={120}
          />
        </div>

        {/* Topic filter */}
        <div className="mb-3">
          <p className="text-xs text-[#9CA3AF] font-[family-name:var(--font-body)] mb-1.5">
            {label("Chọn chủ đề (không bắt buộc):", "Pick a topic (optional):")}
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTopicFilter("")}
              className={`text-xs px-3 py-1.5 rounded-full font-[family-name:var(--font-body)] font-medium transition-colors min-h-[32px]
                ${
                  topicFilter === ""
                    ? "bg-[#F97316] text-white"
                    : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:bg-[#FFF8F0]"
                }`}
              aria-pressed={topicFilter === ""}
            >
              {label("Tất cả", "All")}
            </button>
            {topics.map((t) => {
              const active = topicFilter === t.slug;
              return (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => setTopicFilter(t.slug)}
                  className={`text-xs px-3 py-1.5 rounded-full font-[family-name:var(--font-body)] font-medium transition-colors min-h-[32px] inline-flex items-center gap-1
                    ${active ? "text-white" : "bg-white text-[#6B7280] border border-[#E5E7EB] hover:bg-[#FFF8F0]"}`}
                  style={active ? { backgroundColor: t.color } : undefined}
                  aria-pressed={active}
                >
                  <span aria-hidden="true">{t.emoji}</span>
                  {mode === "en" ? t.name.en : mode === "vi" ? t.name.vi : t.name.vi}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit + Reset */}
        <div className="flex items-center gap-2">
          <button
            type="submit"
            disabled={draft.trim().length < MIN_QUERY_LENGTH}
            className="flex-1 bg-[#F97316] text-white font-[family-name:var(--font-display)] font-bold
              px-6 py-3 rounded-[var(--radius-kid)] text-[length:var(--text-kid-base)]
              transition-all duration-200
              hover:bg-[#EA580C] hover:shadow-md
              active:scale-95 motion-reduce:active:scale-100
              focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none
              disabled:opacity-50 disabled:cursor-not-allowed min-h-[48px]"
          >
            {label("Hỏi Cú Con 🦉", "Ask WhyBot 🦉")}
          </button>
          {(submitted || draft) && (
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-3 rounded-[var(--radius-kid)] bg-white border border-[#E5E7EB] text-[#6B7280] font-[family-name:var(--font-body)] text-sm
                hover:bg-[#F9FAFB] transition-colors min-h-[48px]
                focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none"
              aria-label={label("Xoá", "Clear")}
            >
              ✕
            </button>
          )}
        </div>
      </form>

      {/* Answer */}
      {hasSubmitted && answer && (
        <section
          aria-live="polite"
          aria-label={label("Câu trả lời", "Answer")}
          className="mb-6"
        >
          <div
            className={`rounded-[var(--radius-kid-lg)] p-5 shadow-sm border
              ${
                answer.hasAnswer
                  ? "bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-[#FDE68A]"
                  : "bg-white border-dashed border-[#E5E7EB]"
              }`}
          >
            <div className="flex items-start gap-3 mb-2">
              <span className="text-2xl" aria-hidden="true">
                {answer.hasAnswer ? "🦉" : "🤔"}
              </span>
              <p className="text-xs uppercase tracking-wide text-[#92400E] font-[family-name:var(--font-display)] font-bold pt-1">
                {answer.hasAnswer
                  ? label("Cú Con trả lời", "WhyBot says")
                  : label("Cú Con đang nghĩ...", "WhyBot is thinking...")}
              </p>
            </div>

            {showVi && answer.vi && (
              <p className="font-[family-name:var(--font-body)] text-[length:var(--text-kid-base)] text-[#374151] whitespace-pre-line leading-relaxed">
                {answer.vi}
              </p>
            )}
            {showEn && answer.en && (
              <p
                className={`font-[family-name:var(--font-body)] whitespace-pre-line leading-relaxed
                  ${
                    mode === "bilingual"
                      ? "text-sm text-[#6B7280] italic mt-3"
                      : "text-[length:var(--text-kid-base)] text-[#374151]"
                  }`}
              >
                {answer.en}
              </p>
            )}
          </div>

          {/* Parent-facing references */}
          {answer.references.length > 0 && (
            <details className="mt-3 bg-white rounded-[var(--radius-kid)] border border-[#E5E7EB] open:shadow-sm">
              <summary
                className="cursor-pointer list-none px-4 py-2.5 text-xs text-[#6B7280] font-[family-name:var(--font-body)] flex items-center justify-between hover:bg-[#F9FAFB] rounded-[var(--radius-kid)]
                  focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true">📚</span>
                  {label(
                    "Dành cho phụ huynh: nguồn tham khảo",
                    "For parents: sources used"
                  )}
                </span>
                <span aria-hidden="true" className="text-[#9CA3AF]">›</span>
              </summary>
              <ul className="px-4 pb-3 pt-1 space-y-1.5">
                {answer.references.map((ref) => (
                  <li
                    key={ref.chunkId}
                    className="text-xs text-[#6B7280] font-[family-name:var(--font-body)] flex items-start gap-1.5"
                  >
                    <span aria-hidden="true" className="text-[#9CA3AF] mt-0.5">•</span>
                    <span>
                      <span className="font-semibold text-[#374151]">{ref.title}</span>
                      {ref.pageNumber !== undefined && (
                        <span className="text-[#9CA3AF]">
                          {" "}— {label(`trang ${ref.pageNumber}`, `page ${ref.pageNumber}`)}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      {/* Empty state — first visit, no submission yet */}
      {!hasSubmitted && (
        <section className="bg-white rounded-[var(--radius-kid-lg)] p-5 border border-dashed border-[#E5E7EB] mb-6">
          <p className="text-sm text-[#78716C] font-[family-name:var(--font-body)] leading-relaxed">
            {label(
              "Hãy thử hỏi: 'Vì sao trời mưa?', 'Mèo có gì đặc biệt?', hay 'Bộ não làm gì?'.",
              "Try asking: 'Why does it rain?', 'What is special about cats?', or 'What does the brain do?'."
            )}
          </p>
        </section>
      )}

      {/* Safety notice */}
      <section className="mt-2 p-4 rounded-[var(--radius-kid)] bg-[#F0FDF4] border border-[#BBF7D0] text-xs text-[#166534] font-[family-name:var(--font-body)] leading-relaxed">
        <p className="font-semibold mb-1 inline-flex items-center gap-1">
          <span aria-hidden="true">🛡️</span>
          {label("Vì sao Cú Con an toàn?", "Why is WhyBot safe?")}
        </p>
        <p>
          {label(
            "Cú Con không trò chuyện tự do và không bịa câu trả lời. Mỗi câu trả lời đều được lấy từ một cuốn sách đã có trong thư viện của ứng dụng.",
            "WhyBot does not do open-ended chat and never invents answers. Every reply comes only from a book already in our local library."
          )}
        </p>
      </section>
    </>
  );
}
