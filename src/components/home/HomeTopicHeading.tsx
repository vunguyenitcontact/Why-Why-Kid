"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function HomeTopicHeading() {
  const { showVi, showEn, mode } = useLanguage();

  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="text-2xl">📚</span>
      <div>
        {showVi && (
          <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D]">
            Chủ đề
          </h2>
        )}
        {showEn && (
          <p className={mode === "bilingual" ? "text-xs text-[#9CA3AF]" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D]"}>
            Topics to explore
          </p>
        )}
      </div>
    </div>
  );
}
