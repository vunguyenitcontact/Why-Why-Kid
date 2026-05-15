import type { AgeRange, ContentStatus, LanguageMode } from "./common";

/** Which language a source / chunk was authored in. */
export type SourceLanguage = "vi" | "en";

/** Where the source came from. */
export type SourceType =
  | "book"
  | "encyclopedia"
  | "magazine"
  | "internal-curated"
  | "other";

/** Safety review state of a chunk. Only "approved" chunks are searchable. */
export type SafetyStatus = "approved" | "pending" | "rejected";

/**
 * A high-level source document (a book, encyclopedia, guide).
 * Local-only for Phase 9. No real file storage yet.
 */
export interface SourceDocument {
  id: string;
  title: string;
  language: SourceLanguage;
  sourceType: SourceType;
  ageRange: AgeRange;
  status: ContentStatus;
  /** Optional original file name if/when uploaded. */
  fileName?: string;
  /** Optional public URL if hosted. */
  fileUrl?: string;
  /** Short description for parents (not shown to children). */
  description?: string;
  /** ISO date string. */
  createdAt?: string;
}

/**
 * A short, child-safe excerpt extracted from a SourceDocument.
 * These are what the Ask page searches over.
 */
export interface SourceChunk {
  id: string;
  documentId: string;
  /** Topic slug — must match an existing topic where possible. */
  topic: string;
  /** The chunk text in its source language. Keep short, child-safe. */
  text: string;
  /** Author language of this chunk. */
  language: SourceLanguage;
  /** Page number in the source document, when known. */
  pageNumber?: number;
  /** Keywords (lowercased) for keyword search. Both vi + en allowed. */
  keywords: string[];
  /** Only "approved" chunks are searchable. */
  safetyStatus: SafetyStatus;
  createdAt?: string;
}

/** Output of searchKnowledge — a chunk plus its computed score. */
export interface SourceSearchResult {
  chunk: SourceChunk;
  document: SourceDocument | undefined;
  /** Higher score = better match. 0 means no match. */
  score: number;
  /** Which tokens of the query matched this chunk. */
  matchedTokens: string[];
}

/**
 * Output of buildSourceBasedAnswer — a deterministic, source-grounded answer.
 */
export interface SourceAnswer {
  /** True only if a confident, grounded answer was assembled. */
  hasAnswer: boolean;
  /** Language mode the answer was rendered for. */
  languageMode: LanguageMode;
  /** Vietnamese text (set when mode is "vi" or "bilingual"). */
  vi?: string;
  /** English text (set when mode is "en" or "bilingual"). */
  en?: string;
  /** Top references shown to parents. */
  references: Array<{
    title: string;
    pageNumber?: number;
    documentId: string;
    chunkId: string;
  }>;
}
