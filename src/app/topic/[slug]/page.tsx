import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getTopics, getTopicBySlug, getQuestionsByTopic } from "@/lib/content";
import type { Metadata } from "next";

interface TopicPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getTopics().map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) return { title: "Not Found" };
  return {
    title: `${topic.name.vi} / ${topic.name.en} | Vì Sao Nhỉ?`,
    description: `${topic.description.vi} ${topic.description.en}`,
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = getTopicBySlug(slug);
  if (!topic) notFound();

  const questions = getQuestionsByTopic(slug);

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 pb-8">
        {/* Banner */}
        <section
          className="rounded-[var(--radius-kid-xl)] p-6 mb-6 mt-4"
          style={{ backgroundColor: topic.backgroundColor }}
        >
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#374151] mb-4 transition-colors">
            ← Trang chủ / Home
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
                {topic.name.vi}
              </h1>
              <p className="text-[length:var(--text-kid-sm)] text-[#6B7280]">{topic.name.en}</p>
              <p className="text-[length:var(--text-kid-sm)] text-[#9CA3AF] mt-1">{topic.description.vi}</p>
            </div>
          </div>
        </section>

        {/* Question list */}
        <section>
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-4 flex items-center gap-2">
            <span>❓</span> Câu hỏi · Questions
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
                    <h3 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
                      {q.question.vi}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] mt-0.5 italic">{q.question.en}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#F3F4F6] text-[#6B7280]">
                        {q.difficulty === "easy" ? "⭐ Dễ" : q.difficulty === "medium" ? "⭐⭐ Vừa" : "⭐⭐⭐ Khó"}
                      </span>
                      <span className="text-xs text-[#D1D5DB]">
                        {q.vocabulary.length} từ vựng
                      </span>
                    </div>
                  </div>
                  <span className="text-[#D1D5DB] text-lg flex-shrink-0">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
