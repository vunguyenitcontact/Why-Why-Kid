"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import type { Topic } from "@/types/topic";

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
  const { showVi, showEn, mode } = useLanguage();

  const name = mode === "en" ? topic.name.en : mode === "vi" ? topic.name.vi : topic.name.vi;
  const subName = mode === "bilingual" ? topic.name.en : undefined;
  const badge = mode === "en" ? "questions" : "câu hỏi";

  return (
    <Link
      href={`/topic/${topic.slug}`}
      className="block rounded-[var(--radius-kid-lg)] p-4 transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] shadow-md hover:shadow-lg"
      style={{ backgroundColor: topic.backgroundColor }}
      aria-label={`${topic.name.vi} / ${topic.name.en}`}
    >
      <div className="flex flex-col items-center text-center gap-2">
        {/* Emoji icon */}
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-sm"
          style={{ backgroundColor: `${topic.color}20` }}
        >
          {topic.emoji}
        </div>

        {/* Topic name */}
        <div>
          <h3
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)]"
            style={{ color: topic.color }}
          >
            {name}
          </h3>
          {subName && (
            <p className="text-xs text-[#6B7280] mt-0.5">
              {subName}
            </p>
          )}
        </div>

        {/* Question count badge */}
        <span
          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white font-medium"
          style={{ backgroundColor: topic.color }}
        >
          {topic.questionCount} {badge}
        </span>
      </div>
    </Link>
  );
}
