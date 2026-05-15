"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { showVi, showEn, mode } = useLanguage();

  return (
    <footer className="mt-12 py-6 px-4 text-center border-t border-[#F78C6B]/10">
      <Link
        href="/parents"
        className="inline-flex items-center gap-1.5 text-sm text-[#7C3AED] hover:text-[#6D28D9] font-[family-name:var(--font-display)] font-semibold transition-colors mb-3"
      >
        <span aria-hidden="true">👨‍👩‍👧</span>
        {mode === "vi"
          ? "Bảng theo dõi của phụ huynh"
          : mode === "en"
            ? "Parent Dashboard"
            : "Bảng theo dõi của phụ huynh · Parent Dashboard"}
      </Link>
      <p className="text-sm text-[#9CA3AF] font-[family-name:var(--font-body)]">
        © 2026 Vì Sao Nhỉ? / Why Why Kids
      </p>
      {showVi && (
        <p className="text-xs text-[#D1D5DB] mt-1">
          Ứng dụng giáo dục cho trẻ em
        </p>
      )}
      {showEn && (
        <p className={`text-xs text-[#D1D5DB] ${mode === "bilingual" ? "mt-0.5" : "mt-1"}`}>
          Educational app for children
        </p>
      )}
    </footer>
  );
}
