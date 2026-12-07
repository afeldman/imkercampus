import { fnv1a } from "./hash.ts";
import { mulberry32 } from "./zufall.ts";

export interface GemischteOption {
  text: string;
  /** Position der Option in der ursprünglichen Frontmatter-Liste. */
  original: number;
}

export interface GemischteFrage {
  optionen: GemischteOption[];
  /** Indizes der richtigen Antworten in der gemischten Reihenfolge, aufsteigend. */
  richtig: number[];
}

/**
 * Mischt die Optionen einer Frage deterministisch. Der `seed` (z. B. Kapitel-URL
 * plus Fragenindex) bestimmt die Reihenfolge, damit der Build reproduzierbar
 * bleibt. Die Eingabe wird nicht verändert.
 */
export function mischeFrage(
  frage: { optionen: string[]; richtig: number[] },
  seed: string,
): GemischteFrage {
  const zufall = mulberry32(fnv1a(seed));
  const reihenfolge = mischeIndizes(frage.optionen.length, zufall);
  const optionen = reihenfolge.map((original) => ({
    text: frage.optionen[original],
    original,
  }));
  const richtig = optionen.flatMap((option, neu) =>
    frage.richtig.includes(option.original) ? [neu] : []
  );
  return { optionen, richtig };
}

/** Fisher-Yates über `0..n-1`. */
function mischeIndizes(n: number, zufall: () => number): number[] {
  const indizes = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(zufall() * (i + 1));
    [indizes[i], indizes[j]] = [indizes[j], indizes[i]];
  }
  return indizes;
}
