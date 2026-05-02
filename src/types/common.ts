/** Bilingual content — every user-facing string uses this shape */
export interface BilingualText {
  vi: string;
  en: string;
}

/** Language display modes */
export type LanguageMode = "vi" | "en" | "bilingual";

/** Age range for content targeting */
export interface AgeRange {
  min: number;
  max: number;
}

/** Difficulty level */
export type Difficulty = "easy" | "medium" | "hard";

/** Content status for editorial workflow */
export type ContentStatus = "draft" | "review" | "published";

/** Image reference */
export interface ImageRef {
  src: string;
  alt: BilingualText;
  width: number;
  height: number;
}

/** Audio reference (future — Phase 5+) */
export interface AudioRef {
  vi?: string;
  en?: string;
}
