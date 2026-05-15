import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DailyContent from "@/components/daily/DailyContent";
import { getDailyQuestion, getTopicBySlug, getRelatedQuestions } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Câu hỏi hôm nay | Vì Sao Nhỉ?",
  description: "Mỗi ngày một câu hỏi thú vị dành cho bé. Every day a fun question for kids.",
};

export default function DailyPage() {
  const question = getDailyQuestion();
  const topic = getTopicBySlug(question.topicSlug);
  const relatedQuestions = getRelatedQuestions(question.id, 3);
  const relatedTopics = relatedQuestions.map((q) => getTopicBySlug(q.topicSlug));

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 pb-8 pt-4">
        <DailyContent
          question={question}
          topic={topic}
          relatedQuestions={relatedQuestions}
          relatedTopics={relatedTopics}
        />
      </main>
      <Footer />
    </>
  );
}
