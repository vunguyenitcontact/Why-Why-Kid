import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ParentDashboard from "@/components/parents/ParentDashboard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bảng theo dõi của phụ huynh | Vì Sao Nhỉ?",
  description:
    "Theo dõi hành trình học tập của con. Track your child's learning journey with curated, child-safe bilingual content.",
};

export default function ParentsPage() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 pb-8 pt-4">
        <ParentDashboard />
      </main>
      <Footer />
    </>
  );
}
