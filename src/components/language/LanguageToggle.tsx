"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { LanguageMode } from "@/types/common";

const modes: { value: LanguageMode; label: string; icon: string }[] = [
  { value: "vi", label: "Tiếng Việt", icon: "🇻🇳" },
  { value: "bilingual", label: "Cả hai", icon: "🌐" },
  { value: "en", label: "English", icon: "🇬🇧" },
];

export default function LanguageToggle() {
  const { mode, setMode } = useLanguage();

  return (
    <div className="flex items-center bg-white/80 rounded-full p-0.5 shadow-sm border border-[#E5E7EB]">
      {modes.map((m) => (
        <button
          key={m.value}
          onClick={() => setMode(m.value)}
          className={`
            flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium
            transition-all duration-200 min-w-[44px] justify-center
            ${
              mode === m.value
                ? "bg-[#F97316] text-white shadow-sm"
                : "text-[#6B7280] hover:text-[#374151] hover:bg-[#F3F4F6]"
            }
          `}
          aria-label={`Switch to ${m.label}`}
          aria-pressed={mode === m.value}
        >
          <span className="text-sm">{m.icon}</span>
          <span className="hidden sm:inline">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
