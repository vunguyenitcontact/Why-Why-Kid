import Link from "next/link";
import type { Question } from "@/types/question";
import { getTopicBySlug } from "@/lib/content";

interface DailyQuestionCardProps {
  question: Question;
}

export default function DailyQuestionCard({ question }: DailyQuestionCardProps) {
  const topic = getTopicBySlug(question.topicSlug);

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-kid-xl)] bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] p-5 shadow-lg border border-[#FDBA74]/30">
      {/* Decorative sparkles */}
      <div className="absolute top-3 right-4 text-2xl animate-pulse">✨</div>
      <div className="absolute bottom-4 left-4 text-lg opacity-30">🌟</div>

      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">📅</span>
        <div>
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#C2410C]">
            Câu hỏi hôm nay
          </h2>
          <p className="text-xs text-[#EA580C]">Question of the Day</p>
        </div>
      </div>

      {/* Topic badge */}
      {topic && (
        <span
          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-white font-medium mb-3"
          style={{ backgroundColor: topic.color }}
        >
          {topic.emoji} {topic.name.vi}
        </span>
      )}

      {/* Question */}
      <h3 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-xl)] text-[#7C2D12] mb-1 leading-snug">
        {question.question.vi}
      </h3>
      <p className="text-[length:var(--text-kid-sm)] text-[#9A3412] mb-4 italic">
        {question.question.en}
      </p>

      {/* Explanation preview */}
      <p className="text-[length:var(--text-kid-sm)] text-[#78716C] mb-4 line-clamp-2">
        {question.explanation.vi}
      </p>

      {/* CTA */}
      <Link
        href={`/question/${question.id}`}
        className="inline-flex items-center gap-2 bg-[#F97316] text-white font-[family-name:var(--font-display)] font-bold px-5 py-2.5 rounded-[var(--radius-kid)] text-[length:var(--text-kid-sm)] transition-all duration-200 hover:bg-[#EA580C] hover:shadow-md active:scale-95"
      >
        Đọc thêm · Read more
        <span className="text-lg">→</span>
      </Link>
    </div>
  );
}
