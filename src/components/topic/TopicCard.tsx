import Link from "next/link";
import type { Topic } from "@/types/topic";

interface TopicCardProps {
  topic: Topic;
}

export default function TopicCard({ topic }: TopicCardProps) {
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
            {topic.name.vi}
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5">
            {topic.name.en}
          </p>
        </div>

        {/* Question count badge */}
        <span
          className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full text-white font-medium"
          style={{ backgroundColor: topic.color }}
        >
          {topic.questionCount} câu hỏi
        </span>
      </div>
    </Link>
  );
}
