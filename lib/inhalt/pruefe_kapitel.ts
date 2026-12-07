import { KURSE } from "./schema.ts";
import { istText, istTextListe } from "./typen.ts";
import { pruefeFragen } from "./pruefe_fragen.ts";
import { pruefeAnhaenge } from "./pruefe_anhaenge.ts";
import { heikelFehler } from "./heikel.ts";

export interface Ergebnis {
  fehler: string[];
  warnungen: string[];
}

const STATUS = ["entwurf-ki", "geprueft"];

/**
 * Prüft das Frontmatter eines Kapitels. `data.content` ist der Markdown-Body.
 * Jede Meldung beginnt mit `pfad: `.
 */
export function pruefeKapitel(
  data: Record<string, unknown>,
  pfad: string,
): Ergebnis {
  const anhaenge = pruefeAnhaenge(data.quellen, data.bilder);
  const fehler = [
    ...pflichtfehler(data),
    ...statusfehler(data),
    ...heikelFehler(data),
    ...pruefeFragen(data.selbsttest),
    ...anhaenge.fehler,
  ];
  return {
    fehler: fehler.map((m) => `${pfad}: ${m}`),
    warnungen: anhaenge.warnungen.map((m) => `${pfad}: ${m}`),
  };
}

function pflichtfehler(data: Record<string, unknown>): string[] {
  const fehler: string[] = [];
  if (!istText(data.title)) fehler.push("title fehlt");

  if (data.kurs === undefined) {
    fehler.push("kurs fehlt");
  } else if (!KURSE.includes(data.kurs as typeof KURSE[number])) {
    fehler.push(`kurs unbekannt: ${String(data.kurs)}`);
  }

  if (!Number.isInteger(data.reihenfolge)) {
    fehler.push("reihenfolge fehlt oder ist keine ganze Zahl");
  }
  if (!istTextListe(data.zielgruppe) || data.zielgruppe.length === 0) {
    fehler.push("zielgruppe fehlt");
  }
  return fehler;
}

function statusfehler(data: Record<string, unknown>): string[] {
  if (data.status === undefined) return ["status fehlt"];
  if (!STATUS.includes(String(data.status))) {
    return [`status unbekannt: ${String(data.status)}`];
  }
  if (data.status !== "geprueft") return [];

  const fehler: string[] = [];
  if (!istText(data.geprueft_von)) fehler.push("geprueft_von fehlt");
  if (!istText(data.geprueft_am)) fehler.push("geprueft_am fehlt");
  return fehler;
}
