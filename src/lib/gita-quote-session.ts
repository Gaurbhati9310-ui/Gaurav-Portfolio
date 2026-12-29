import { bhagavadGitaQuotes, type GitaQuote } from "@/data/bhagavadGitaQuotes";

export const SESSION_KEY = "bhagavad_gita_session_quote";
export const LAST_QUOTE_KEY = "bhagavad_gita_last_quote";

export const DEFAULT_GITA_QUOTE: GitaQuote =
  bhagavadGitaQuotes.find((q) => q.id === 201) ?? bhagavadGitaQuotes[0]!;

/**
 * Returns the session-persisted Bhagavad Gita quote.
 *
 * 1. Checks sessionStorage first — keeps the exact same quote during navigation/refreshes.
 * 2. On a new session, reads localStorage to exclude the previous quote ID,
 *    picks a random remaining quote, and persists it.
 */
export function getSessionGitaQuote(): GitaQuote {
  if (typeof window === "undefined") {
    return DEFAULT_GITA_QUOTE;
  }

  try {
    const sessionVal = sessionStorage.getItem(SESSION_KEY);
    if (sessionVal) {
      const parsedId = Number(sessionVal);
      if (!Number.isNaN(parsedId)) {
        const found = bhagavadGitaQuotes.find((q) => q.id === parsedId);
        if (found) return found;
      }
      try {
        const parsedObj = JSON.parse(sessionVal) as GitaQuote;
        if (parsedObj?.text && parsedObj?.chapter && parsedObj?.verse) {
          return parsedObj;
        }
      } catch {
        // Continue to fresh selection
      }
    }

    let lastId: number | null = null;
    const lastVal = localStorage.getItem(LAST_QUOTE_KEY);
    if (lastVal) {
      const parsedLast = Number(lastVal);
      if (!Number.isNaN(parsedLast)) {
        lastId = parsedLast;
      }
    }

    const candidatePool =
      lastId !== null
        ? bhagavadGitaQuotes.filter((q) => q.id !== lastId)
        : bhagavadGitaQuotes;

    const pool = candidatePool.length > 0 ? candidatePool : bhagavadGitaQuotes;
    const randomIndex = Math.floor(Math.random() * pool.length);
    const selected = pool[randomIndex] ?? DEFAULT_GITA_QUOTE;

    sessionStorage.setItem(SESSION_KEY, String(selected.id));
    localStorage.setItem(LAST_QUOTE_KEY, String(selected.id));

    return selected;
  } catch (err) {
    console.warn("Storage access failed, using in-memory fallback:", err);
    return DEFAULT_GITA_QUOTE;
  }
}
