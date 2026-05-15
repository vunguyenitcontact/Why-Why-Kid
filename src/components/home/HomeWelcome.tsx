"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function HomeWelcome() {
  const { showVi, showEn, mode } = useLanguage();

  return (
    <section className="text-center py-8">
      {showVi && (
        <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] mb-2">
          Chào bạn nhỏ! 👋
        </h2>
      )}
      {showEn && (
        <p className={`font-[family-name:var(--font-body)] ${mode === "bilingual" ? "text-[length:var(--text-kid-base)] text-[#6B7280]" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] mb-2"}`}>
          Hello, little explorer!
        </p>
      )}
      {showVi && (
        <p className="text-[length:var(--text-kid-sm)] text-[#9CA3AF] mt-2 max-w-md mx-auto font-[family-name:var(--font-body)]">
          Hãy cùng khám phá thế giới qua những câu hỏi thú vị nhé!
        </p>
      )}
      {showEn && (
        <p className={`max-w-md mx-auto ${mode === "bilingual" ? "text-xs text-[#D1D5DB] mt-1" : "text-[length:var(--text-kid-sm)] text-[#9CA3AF] mt-2 font-[family-name:var(--font-body)]"}`}>
          Let&apos;s explore the world through fun questions!
        </p>
      )}
    </section>
  );
}
