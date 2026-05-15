"use client";

import { useLanguage } from "@/context/LanguageContext";
import type { BilingualText as BilingualTextType } from "@/types/common";

interface BilingualTextProps {
  text: BilingualTextType;
  /** CSS class for Vietnamese text */
  viClassName?: string;
  /** CSS class for English text */
  enClassName?: string;
  /** Element type (default: p) */
  as?: "p" | "span" | "h1" | "h2" | "h3" | "li";
}

/**
 * Renders bilingual text based on current language mode.
 * - vi mode: Vietnamese only
 * - en mode: English only
 * - bilingual mode: Vietnamese first, English below
 */
export default function BilingualText({
  text,
  viClassName = "",
  enClassName = "",
  as: Tag = "p",
}: BilingualTextProps) {
  const { showVi, showEn } = useLanguage();

  return (
    <>
      {showVi && <Tag className={viClassName}>{text.vi}</Tag>}
      {showEn && <Tag className={enClassName}>{text.en}</Tag>}
    </>
  );
}
