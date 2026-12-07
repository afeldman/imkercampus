import { istObjekt } from "./typen.ts";

/** Mengenangabe wie „60 ml“, „3 Tagen“, „2,5 g“, „10 Prozent“, „35 °C“, „3 Tropfen“. */
const MENGE =
  /\d+([.,]\d+)?\s*(%|°\s*c|grad|tropfen|prozent|tage?n?|wochen?|stunden?|milliliter|liter|ml|mg|gramm|g|kg|[µμ]l|[µμ]g|l)(?!\p{L})/iu;

/** Verhältnis wie „1:10“. */
const VERHAELTNIS = /\d+\s*:\s*\d+/;

/**
 * Heikle Kapitel dürfen bis zur Freigabe keine Mengen nennen.
 * Geprüft werden Body und Selbsttest-Texte. Nur bei `status: entwurf-ki`.
 */
export function heikelFehler(data: Record<string, unknown>): string[] {
  if (data.heikel !== true || data.status !== "entwurf-ki") return [];
  const texte = [data.content, ...selbsttestTexte(data.selbsttest)];
  const treffer = texte.some((t) =>
    typeof t === "string" && (MENGE.test(t) || VERHAELTNIS.test(t))
  );
  return treffer ? ["heikles Kapitel enthält Mengenangabe"] : [];
}

function selbsttestTexte(selbsttest: unknown): string[] {
  if (!Array.isArray(selbsttest)) return [];
  return selbsttest.flatMap((frage) => {
    if (!istObjekt(frage)) return [];
    const optionen = Array.isArray(frage.optionen) ? frage.optionen : [];
    return [frage.frage, frage.erklaerung, ...optionen];
  });
}
