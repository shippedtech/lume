import { DOC_CHUNKS } from "./docs";
import type { DocChunk } from "./types";

// Tiny keyword-overlap retrieval. Good enough for a demo with 12 chunks —
// ships in milliseconds, no embedding model required, and the result is
// transparent enough to explain on camera.
const STOP_WORDS = new Set([
  "the","a","an","is","are","be","been","of","to","in","on","for","with",
  "and","or","but","if","then","else","this","that","these","those","at","by",
  "from","as","it","its","we","i","you","they","he","she","do","does","did",
  "have","has","had","can","cant","cannot","not","no","yes","my","our","your",
  "their","what","which","when","where","who","whom","why","how","there","here",
  "into","about","over","under","off","up","down","because","so","just","also",
  "very","really","like","one","two","three","some","any","all","get","got",
  "use","using","used","make","made","want","wanted","need","needed","keep",
  "still","again","ago","yesterday","today","mo","mon","fri",
]);

function stem(token: string): string {
  // Crude but effective for English: collapse common inflections so that
  // "refund"/"refunds"/"refunded"/"refunding" all bucket together.
  if (token.length <= 4) return token;
  for (const suffix of ["ingly", "edly", "ing", "ies", "ied", "ed", "es", "s"]) {
    if (token.length > suffix.length + 2 && token.endsWith(suffix)) {
      return token.slice(0, -suffix.length);
    }
  }
  return token;
}

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2 && !STOP_WORDS.has(t))
    .map(stem);
}

export interface ScoredChunk extends DocChunk {
  score: number;
  matchedTerms: string[];
}

export function retrieve(query: string, topK = 4): ScoredChunk[] {
  const queryTokens = new Set(tokenize(query));
  if (queryTokens.size === 0) return [];

  const scored: ScoredChunk[] = DOC_CHUNKS.map((chunk) => {
    const text = `${chunk.source} ${chunk.section} ${chunk.text}`;
    const chunkTokens = tokenize(text);
    const matched = new Set<string>();
    let score = 0;
    for (const tok of chunkTokens) {
      if (queryTokens.has(tok)) {
        matched.add(tok);
        score += 1;
      }
    }
    // Boost for matches in the section title (more semantic weight)
    const titleTokens = tokenize(`${chunk.source} ${chunk.section}`);
    for (const tok of titleTokens) {
      if (queryTokens.has(tok)) score += 1.5;
    }
    return {
      ...chunk,
      score,
      matchedTerms: Array.from(matched),
    };
  });

  return scored
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}
