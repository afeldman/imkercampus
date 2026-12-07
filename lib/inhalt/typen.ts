/** Laufzeit-Typprüfungen für unbekannte Frontmatter-Werte. */

export function istObjekt(wert: unknown): wert is Record<string, unknown> {
  return typeof wert === "object" && wert !== null && !Array.isArray(wert);
}

export function istText(wert: unknown): wert is string {
  return typeof wert === "string" && wert.trim().length > 0;
}

export function istTextListe(wert: unknown): wert is string[] {
  return Array.isArray(wert) && wert.every((w) => typeof w === "string");
}
