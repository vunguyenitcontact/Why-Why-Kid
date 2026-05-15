"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { LanguageMode, BilingualText } from "@/types/common";

interface LanguageContextValue {
  mode: LanguageMode;
  setMode: (mode: LanguageMode) => void;
  /** Get text based on current mode. In "bilingual" returns null — caller renders both. */
  t: (text: BilingualText) => string | null;
  showVi: boolean;
  showEn: boolean;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<LanguageMode>("bilingual");

  const showVi = mode === "vi" || mode === "bilingual";
  const showEn = mode === "en" || mode === "bilingual";

  const t = useCallback(
    (text: BilingualText): string | null => {
      if (mode === "vi") return text.vi;
      if (mode === "en") return text.en;
      return null; // bilingual — caller should render both
    },
    [mode]
  );

  return (
    <LanguageContext.Provider value={{ mode, setMode, t, showVi, showEn }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
