import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import TopicGrid from "@/components/topic/TopicGrid";
import DailyQuestionCard from "@/components/question/DailyQuestionCard";
import { getTopics, getDailyQuestion } from "@/lib/content";

export default function HomePage() {
  const topics = getTopics();
  const dailyQuestion = getDailyQuestion();

  return (
    <>
      <Header />
      <main className="max-w-4xl mx-auto px-4 pb-8">
        {/* Welcome Section */}
        <section className="text-center py-8">
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] mb-2">
            Chào bạn nhỏ! 👋
          </h2>
          <p className="text-[length:var(--text-kid-base)] text-[#6B7280] font-[family-name:var(--font-body)]">
            Hello, little explorer!
          </p>
          <p className="text-[length:var(--text-kid-sm)] text-[#9CA3AF] mt-2 max-w-md mx-auto font-[family-name:var(--font-body)]">
            Hãy cùng khám phá thế giới qua những câu hỏi thú vị nhé!
          </p>
          <p className="text-xs text-[#D1D5DB] mt-1">
            Let&apos;s explore the world through fun questions!
          </p>
        </section>

        {/* Daily Question */}
        <section className="mb-10">
          <DailyQuestionCard question={dailyQuestion} />
        </section>

        {/* Topics */}
        <section>
          <div className="flex items-center gap-2 mb-5">
            <span className="text-2xl">📚</span>
            <div>
              <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D]">
                Chủ đề
              </h2>
              <p className="text-xs text-[#9CA3AF]">Topics to explore</p>
            </div>
          </div>
          <TopicGrid topics={topics} />
        </section>
      </main>
      <Footer />
    </>
  );
}
