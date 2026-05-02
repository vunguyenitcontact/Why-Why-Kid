import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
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

        {/* Question Title */}
        <section className="mb-6">
          {topic && (
            <span
              className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-white font-medium mb-3"
              style={{ backgroundColor: topic.color }}
            >
              {topic.emoji} {topic.name.vi} / {topic.name.en}
            </span>
          )}
          <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] leading-snug mb-1">
            {question.question.vi}
          </h1>
          <p className="text-[length:var(--text-kid-base)] text-[#9CA3AF] italic">
            {question.question.en}
          </p>
        </section>

        {/* Explanation */}
        <section className="bg-white rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4 border-l-4" style={{ borderColor: topic?.color || "#F97316" }}>
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-3 flex items-center gap-2">
            💡 Giải thích · Explanation
          </h2>
          <p className="text-[length:var(--text-kid-base)] text-[#374151] leading-relaxed mb-3 font-[family-name:var(--font-body)]">
            {question.explanation.vi}
          </p>
          <p className="text-[length:var(--text-kid-sm)] text-[#6B7280] italic leading-relaxed font-[family-name:var(--font-body)]">
            {question.explanation.en}
          </p>
        </section>

        {/* Story */}
        <section className="bg-[#FFF7ED] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#9A3412] mb-3 flex items-center gap-2">
            📖 Câu chuyện · Story
          </h2>
          <p className="text-[length:var(--text-kid-base)] text-[#78716C] leading-relaxed mb-3 font-[family-name:var(--font-body)]">
            {question.story.vi}
          </p>
          <p className="text-[length:var(--text-kid-sm)] text-[#A8A29E] italic leading-relaxed font-[family-name:var(--font-body)]">
            {question.story.en}
          </p>
        </section>

        {/* Vocabulary */}
        {question.vocabulary.length > 0 && (
          <section className="mb-4">
            <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-3 flex items-center gap-2">
              📝 Từ vựng · Vocabulary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {question.vocabulary.map((vocab) => (
                <div key={vocab.id} className="bg-white rounded-[var(--radius-kid)] p-4 shadow-sm border border-[#E5E7EB]">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)]" style={{ color: topic?.color || "#F97316" }}>
                      {vocab.word.vi}
                    </span>
                    <span className="text-sm text-[#9CA3AF]">/ {vocab.word.en}</span>
                  </div>
                  <p className="text-sm text-[#6B7280] mb-1">{vocab.definition.vi}</p>
                  <p className="text-xs text-[#9CA3AF] italic">{vocab.definition.en}</p>
                  <div className="mt-2 pt-2 border-t border-[#F3F4F6]">
                    <p className="text-xs text-[#78716C]">💬 {vocab.example.vi}</p>
                    <p className="text-xs text-[#A8A29E] italic">{vocab.example.en}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experiment */}
        {question.experiment && (
          <section className="bg-[#ECFDF5] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4 border border-[#A7F3D0]">
            <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#065F46] mb-3 flex items-center gap-2">
              🧪 Thí nghiệm · Experiment
            </h2>
            <p className="text-[length:var(--text-kid-base)] font-bold text-[#047857] mb-3">
              {question.experiment.title.vi}
            </p>
            <p className="text-sm text-[#059669] italic mb-3">{question.experiment.title.en}</p>

            {/* Safety note */}
            <div className="bg-[#FEF3C7] rounded-[var(--radius-kid)] p-3 mb-4 flex items-start gap-2">
              <span className="text-lg flex-shrink-0">⚠️</span>
              <div>
                <p className="text-sm font-medium text-[#92400E]">{question.experiment.safetyNote.vi}</p>
                <p className="text-xs text-[#B45309] italic">{question.experiment.safetyNote.en}</p>
              </div>
            </div>

            {/* Materials */}
            <h3 className="font-bold text-sm text-[#065F46] mb-2">🛒 Vật liệu / Materials:</h3>
            <ul className="mb-4 space-y-1">
              {question.experiment.materials.map((m, i) => (
                <li key={i} className="text-sm text-[#374151] flex items-start gap-2">
                  <span className="text-[#10B981]">•</span>
                  <span>{m.vi} <span className="text-[#9CA3AF] italic">/ {m.en}</span></span>
                </li>
              ))}
            </ul>

            {/* Steps */}
            <h3 className="font-bold text-sm text-[#065F46] mb-2">📋 Các bước / Steps:</h3>
            <ol className="space-y-2 mb-4">
              {question.experiment.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-sm text-[#374151]">{s.vi}</p>
                    <p className="text-xs text-[#9CA3AF] italic">{s.en}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* What happens */}
            <div className="bg-white/60 rounded-[var(--radius-kid)] p-3">
              <h3 className="font-bold text-sm text-[#065F46] mb-1">🤔 Điều gì xảy ra? / What happens?</h3>
              <p className="text-sm text-[#374151]">{question.experiment.whatHappens.vi}</p>
              <p className="text-xs text-[#9CA3AF] italic mt-1">{question.experiment.whatHappens.en}</p>
            </div>
          </section>
        )}

        {/* Fun Fact */}
        <section className="bg-gradient-to-r from-[#FDF4FF] to-[#FAF5FF] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-6 border border-[#E9D5FF]">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#7C3AED] mb-3 flex items-center gap-2">
            🤩 Bạn biết không? · Fun Fact
          </h2>
          <p className="text-[length:var(--text-kid-base)] text-[#6D28D9] font-medium font-[family-name:var(--font-body)]">
            {question.funFact.vi}
          </p>
          <p className="text-[length:var(--text-kid-sm)] text-[#8B5CF6] italic mt-2 font-[family-name:var(--font-body)]">
            {question.funFact.en}
          </p>
        </section>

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
