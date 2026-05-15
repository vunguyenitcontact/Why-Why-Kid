import { sourceChunks } from "@/data/sourceChunks";
import { sourceDocuments } from "@/data/sourceDocuments";
import type {
  SourceChunk,
  SourceDocument,
  SourceLanguage,
  SourceSearchResult,
} from "@/types/source";

interface SearchOptions {
  topic?: string;
  /** "vi" or "en" — restrict to chunks in that language. */
  language?: SourceLanguage;
  /** Max number of results to return. Defaults to 5. */
  limit?: number;
  /** Minimum score required for a result to be returned. Defaults to 1. */
  minScore?: number;
}

/**
 * Normalize a string for keyword matching.
 *
 * - Lowercases.
 * - Strips Vietnamese diacritics (NFD + combining mark removal).
 * - Maps đ/Đ → d.
 *
 * Example: "Tại sao trời mưa?" → "tai sao troi mua?"
 */
export function normalizeForSearch(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

/**
 * Very small stopword list — only the most common words in both languages.
 * Filtering these prevents queries like "What is a cat" from scoring "is/a/what"
 * matches against every chunk.
 */
const STOPWORDS = new Set([
  // English
  "the", "a", "an", "is", "are", "was", "were", "be", "to", "of", "in", "on",
  "and", "or", "but", "for", "with", "what", "why", "how", "when", "where",
  "who", "do", "does", "did", "i", "you", "we", "they", "it", "this", "that",
  "my", "your", "his", "her", "their",
  // Vietnamese (already normalized — no diacritics)
  "la", "co", "khong", "cua", "va", "thi", "se", "duoc", "nay", "do", "tai",
  "vi", "sao", "the", "nao", "gi", "ai", "khi", "ma", "cho", "ve", "den",
  "tu", "con", "minh", "ta", "ban", "boi",
]);

/**
 * Split a normalized string into tokens. Filters stopwords and very short tokens.
 */
function tokenize(normalized: string): string[] {
  return normalized
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

/**
 * Split a string into a set of normalized word tokens.
 *
 * Word-level matching avoids accidental substring hits — e.g. the keyword
 * "mặt trời" splits into {"mat", "troi"} so the query "trời" matches its
 * own word, but it does NOT cause the keyword "rainy" to falsely match
 * the query "rain" via substring inclusion.
 */
function toWordTokens(input: string): Set<string> {
  const out = new Set<string>();
  for (const t of normalizeForSearch(input).split(/[^a-z0-9]+/)) {
    if (t.length > 0) out.add(t);
  }
  return out;
}

/**
 * Score a single chunk against a list of query tokens.
 *
 * Per-token contributions:
 *   +3 if the token matches one of the chunk's normalized keyword tokens
 *   +2 if the token appears as a word in the chunk's normalized text
 *   +2 if the token matches the topic slug's word tokens
 *   +1 if the token appears as a word in the document title
 *
 * Coverage bonus (applied when the query has 2+ tokens):
 *   +10 if every query token was matched somewhere
 *    +2 per matched token otherwise
 *
 * The coverage bonus prevents a chunk that matches one query token strongly
 * from beating a chunk that matches multiple query tokens. For "vì sao trời
 * mưa", the rain chunk (matches both "trời" + "mưa") should win over the
 * Earth/Sun chunk (matches only "trời" via "mặt trời").
 */
function scoreChunk(
  chunk: SourceChunk,
  document: SourceDocument | undefined,
  tokens: string[]
): { score: number; matchedTokens: string[] } {
  if (tokens.length === 0) return { score: 0, matchedTokens: [] };

  const textTokens = toWordTokens(chunk.text);

  const keywordTokens = new Set<string>();
  for (const kw of chunk.keywords) {
    for (const t of toWordTokens(kw)) keywordTokens.add(t);
  }

  const topicTokens = toWordTokens(chunk.topic);
  const titleTokens = document ? toWordTokens(document.title) : new Set<string>();

  let score = 0;
  const matched = new Set<string>();

  for (const token of tokens) {
    let hit = false;
    if (keywordTokens.has(token)) { score += 3; hit = true; }
    if (textTokens.has(token)) { score += 2; hit = true; }
    if (topicTokens.has(token)) { score += 2; hit = true; }
    if (titleTokens.has(token)) { score += 1; hit = true; }
    if (hit) matched.add(token);
  }

  if (tokens.length > 1 && matched.size > 0) {
    score += matched.size === tokens.length ? 10 : matched.size * 2;
  }

  return { score, matchedTokens: [...matched] };
}

/**
 * Search the local approved source library by keyword.
 *
 * Behavior:
 * - Only chunks with `safetyStatus === "approved"` are considered.
 * - Vietnamese diacritics are normalized so "mèo" matches "meo".
 * - Stopwords are filtered out (so "what is a cat" effectively searches "cat").
 * - Results are scored and returned in descending order, up to `limit`.
 * - No external APIs. No AI. Deterministic and local.
 */
export function searchKnowledge(
  query: string,
  options: SearchOptions = {}
): SourceSearchResult[] {
  const { topic, language, limit = 5, minScore = 1 } = options;

  const normalized = normalizeForSearch(query);
  const tokens = tokenize(normalized);
  if (tokens.length === 0) return [];

  const docsById = new Map<string, SourceDocument>(
    sourceDocuments.map((d) => [d.id, d])
  );

  const results: SourceSearchResult[] = [];

  for (const chunk of sourceChunks) {
    if (chunk.safetyStatus !== "approved") continue;
    if (topic && chunk.topic !== topic) continue;
    if (language && chunk.language !== language) continue;

    const document = docsById.get(chunk.documentId);
    const { score, matchedTokens } = scoreChunk(chunk, document, tokens);
    if (score < minScore) continue;

    results.push({ chunk, document, score, matchedTokens });
  }

  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    // Tie-break: more matched tokens first, then chunk id for determinism.
    if (b.matchedTokens.length !== a.matchedTokens.length) {
      return b.matchedTokens.length - a.matchedTokens.length;
    }
    return a.chunk.id.localeCompare(b.chunk.id);
  });

  return results.slice(0, limit);
}
