import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import QuestionContent from "@/components/question/QuestionContent";
import { getAllQuestions, getQuestionById, getTopicBySlug } from "@/lib/content";
import type { Metadata } from "next";

interface QuestionPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return getAllQuestions().map((q) => ({ id: q.id }));
}

export async function generateMetadata({ params }: QuestionPageProps): Promise<Metadata> {
  const { id } = await params;
  const question = getQuestionById(id);
  if (!question) return { title: "Not Found" };
  return {
    title: `${question.question.vi} | Vì Sao Nhỉ?`,
    description: `${question.explanation.vi.slice(0, 120)}...`,
  };
}

export default async function QuestionPage({ params }: QuestionPageProps) {
  const { id } = await params;
  const question = getQuestionById(id);
  if (!question) notFound();

  const topic = getTopicBySlug(question.topicSlug);

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 pb-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#9CA3AF] mt-4 mb-4">
          <Link href="/" className="hover:text-[#6B7280] transition-colors">🏠</Link>
          <span>/</span>
          <Link href={`/topic/${question.topicSlug}`} className="hover:text-[#6B7280] transition-colors">
            {topic?.emoji} {topic?.name.vi}
          </Link>
        </nav>

        {/* Language-aware content */}
        <QuestionContent question={question} topic={topic} />

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link
            href={`/topic/${question.topicSlug}`}
            className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#374151] transition-colors font-[family-name:var(--font-display)] font-medium"
          >
            ← Quay lại · Back
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
