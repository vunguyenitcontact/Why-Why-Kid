import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AskContent from "@/components/ask/AskContent";
import { getTopics } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hỏi Cú Con · Ask WhyBot",
  description:
    "Đặt câu hỏi cho Cú Con — câu trả lời lấy từ thư viện sách đã được kiểm duyệt. Ask WhyBot a question — answers come only from our approved local library.",
};

export default function AskPage() {
  const topics = getTopics();

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 pb-8 pt-4">
        <AskContent topics={topics} />
      </main>
      <Footer />
    </>
  );
}
