import type { LanguageMode } from "@/types/common";
import type {
  SourceAnswer,
  SourceLanguage,
  SourceSearchResult,
} from "@/types/source";

/**
 * Minimum total score from the top result for an answer to be considered
 * grounded enough to show. Below this, we return the safe fallback.
 */
const MIN_TOP_SCORE = 3;

/** How many chunks to combine into one answer body. */
const MAX_CHUNKS_USED = 2;

/** How many references to show under the answer. */
const MAX_REFERENCES = 3;

const INTRO_VI = "Dựa trên thư viện sách đã được kiểm duyệt của ứng dụng:";
const INTRO_EN = "Based on the app's approved library:";

const FALLBACK_VI =
  "Câu hỏi này thú vị quá! Hiện thư viện của mình chưa có câu trả lời chắc chắn.";
const FALLBACK_EN =
  "That is a great question! Our library does not have a reliable answer yet.";

/**
 * Pick up to `max` results matching the requested language. If not enough
 * match, fall back to whatever language is available so the child still
 * sees source-grounded content.
 *
 * Note: we do NOT translate chunks. If a vi-only chunk is the best match
 * but the child is in en mode, the en answer surfaces the FALLBACK rather
 * than inventing a translation.
 */
function pickResultsForLanguage(
  results: SourceSearchResult[],
  preferred: SourceLanguage,
  max: number
): SourceSearchResult[] {
  const inLang = results.filter((r) => r.chunk.language === preferred);
  return inLang.slice(0, max);
}

function joinChunks(results: SourceSearchResult[]): string {
  return results
    .map((r) => r.chunk.text.trim())
    .filter((s) => s.length > 0)
    .join(" ");
}

/**
 * Build a deterministic, source-grounded answer from search results.
 *
 * Rules:
 * - Never invents facts — answer text is the verbatim chunk text, lightly joined.
 * - If the top result's score is below MIN_TOP_SCORE, returns the safe fallback.
 * - For "vi" mode → answers in Vietnamese only (using vi chunks).
 * - For "en" mode → answers in English only (using en chunks).
 * - For "bilingual" mode → returns both vi and en, each built from chunks
 *   in the matching language only. If one language has no chunks, that
 *   language's body shows the fallback for that language.
 * - Always returns the top references (title + page number) for parent review.
 */
export function buildSourceBasedAnswer(
  query: string,
  searchResults: SourceSearchResult[],
  languageMode: LanguageMode
): SourceAnswer {
  // Use `query` only to keep the signature future-proof; the answer text is
  // assembled from the already-matched chunks, never from the query itself.
  void query;

  const topScore = searchResults[0]?.score ?? 0;
  const groundedEnough = topScore >= MIN_TOP_SCORE;

  // References are taken from the overall top results regardless of language,
  // so parents can see every source the search considered relevant.
  const references = searchResults.slice(0, MAX_REFERENCES).map((r) => ({
    title: r.document?.title ?? "Untitled source",
    pageNumber: r.chunk.pageNumber,
    documentId: r.chunk.documentId,
    chunkId: r.chunk.id,
  }));

  if (!groundedEnough) {
    return {
      hasAnswer: false,
      languageMode,
      vi: languageMode === "en" ? undefined : FALLBACK_VI,
      en: languageMode === "vi" ? undefined : FALLBACK_EN,
      references,
    };
  }

  const wantVi = languageMode === "vi" || languageMode === "bilingual";
  const wantEn = languageMode === "en" || languageMode === "bilingual";

  let viBody: string | undefined;
  let enBody: string | undefined;

  if (wantVi) {
    const viPicked = pickResultsForLanguage(searchResults, "vi", MAX_CHUNKS_USED);
    if (viPicked.length > 0) {
      viBody = `${INTRO_VI}\n\n${joinChunks(viPicked)}`;
    } else {
      viBody = FALLBACK_VI;
    }
  }

  if (wantEn) {
    const enPicked = pickResultsForLanguage(searchResults, "en", MAX_CHUNKS_USED);
    if (enPicked.length > 0) {
      enBody = `${INTRO_EN}\n\n${joinChunks(enPicked)}`;
    } else {
      enBody = FALLBACK_EN;
    }
  }

  // hasAnswer is true if AT LEAST ONE requested language returned grounded text.
  const hasAnswer =
    (wantVi && viBody !== undefined && viBody !== FALLBACK_VI) ||
    (wantEn && enBody !== undefined && enBody !== FALLBACK_EN);

  return {
    hasAnswer,
    languageMode,
    vi: viBody,
    en: enBody,
    references,
  };
}
