"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { searchQuestions, getTopicBySlug } from "@/lib/content";
import type { Question } from "@/types/question";
import type { Topic } from "@/types/topic";

/** Minimum characters before searching */
const MIN_QUERY_LENGTH = 2;

interface SearchResultWithTopic {
  question: Question;
  topic: Topic | undefined;
}

export default function SearchBox() {
  const { showVi, showEn, mode } = useLanguage();
  const [query, setQuery] = useState("");

  /** Language-aware label helper */
  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length >= MIN_QUERY_LENGTH;

  const results: SearchResultWithTopic[] = useMemo(() => {
    if (!isSearching) return [];
    const matched = searchQuestions(trimmedQuery);
    return matched.map((q) => ({
      question: q,
      topic: getTopicBySlug(q.topicSlug),
    }));
  }, [trimmedQuery, isSearching]);

  function handleClear() {
    setQuery("");
  }

  return (
    <section className="mb-8" aria-label={label("Tìm kiếm", "Search")}>
      {/* Search input */}
      <div className="relative">
        <label htmlFor="search-input" className="sr-only">
          {label("Tìm câu hỏi", "Search questions")}
        </label>
        <div className="relative flex items-center">
          <span
            className="absolute left-4 text-xl pointer-events-none"
            aria-hidden="true"
          >
            🔍
          </span>
          <input
            id="search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={label(
              "Tìm câu hỏi... (ví dụ: mèo, bầu trời)",
              'Search questions... (e.g. cat, sky)'
            )}
            className="w-full pl-12 pr-12 py-3.5 rounded-[var(--radius-kid-lg)]
              bg-white border-2 border-[#E5E7EB]
              font-[family-name:var(--font-body)] text-[length:var(--text-kid-base)] text-[#374151]
              placeholder:text-[#9CA3AF] placeholder:text-sm
              transition-all duration-200
              focus:border-[#FDBA74] focus:ring-2 focus:ring-[#FDBA74]/30 focus:outline-none
              shadow-sm hover:shadow-md min-h-[52px]"
            autoComplete="off"
          />
          {query.length > 0 && (
            <button
              onClick={handleClear}
              className="absolute right-3 w-8 h-8 flex items-center justify-center
                rounded-full bg-[#F3F4F6] text-[#6B7280]
                transition-colors duration-150 hover:bg-[#E5E7EB]
                focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none"
              aria-label={label("Xoá tìm kiếm", "Clear search")}
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {isSearching && (
        <div className="mt-4" role="region" aria-live="polite" aria-label={label("Kết quả tìm kiếm", "Search results")}>
          {/* Result count */}
          <p className="text-xs text-[#9CA3AF] mb-3 font-[family-name:var(--font-body)]">
            {results.length > 0
              ? label(
                  `Tìm thấy ${results.length} câu hỏi`,
                  `Found ${results.length} question${results.length !== 1 ? "s" : ""}`
                )
              : ""}
          </p>

          {results.length > 0 ? (
            <ul className="flex flex-col gap-3">
              {results.map(({ question, topic }) => (
                <li key={question.id}>
                  <Link
                    href={`/question/${question.id}`}
                    className="block bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E5E7EB]
                      transition-all duration-200 hover:shadow-md hover:scale-[1.01]
                      active:scale-[0.98] motion-reduce:hover:scale-100 motion-reduce:active:scale-100
                      focus-visible:ring-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none"
                  >
                    {/* Topic badge */}
                    {topic && (
                      <span
                        className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white font-medium mb-2"
                        style={{ backgroundColor: topic.color }}
                      >
                        {topic.emoji}{" "}
                        {mode === "en"
                          ? topic.name.en
                          : mode === "vi"
                            ? topic.name.vi
                            : `${topic.name.vi} / ${topic.name.en}`}
                      </span>
                    )}

                    {/* Question text */}
                    {showVi && (
                      <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
                        {question.question.vi}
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
                        {question.question.en}
                      </p>
                    )}

                    {/* Explanation preview */}
                    {showVi && (
                      <p className="text-sm text-[#78716C] mt-1.5 line-clamp-2 font-[family-name:var(--font-body)]">
                        {question.explanation.vi}
                      </p>
                    )}
                    {!showVi && showEn && (
                      <p className="text-sm text-[#78716C] mt-1.5 line-clamp-2 font-[family-name:var(--font-body)]">
                        {question.explanation.en}
                      </p>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            /* Empty state */
            <div className="text-center py-8 px-4 bg-white rounded-[var(--radius-kid-lg)] border-2 border-dashed border-[#E5E7EB]">
              <span className="text-4xl block mb-3" aria-hidden="true">🤔</span>
              {showVi && (
                <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#374151] mb-1">
                  Chưa tìm thấy câu hỏi phù hợp. Con thử hỏi cách khác nhé!
                </p>
              )}
              {showEn && (
                <p
                  className={`font-[family-name:var(--font-body)] ${
                    mode === "bilingual"
                      ? "text-sm text-[#9CA3AF] italic"
                      : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#374151] mb-1"
                  }`}
                >
                  No matching question yet. Try another question!
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
