import { istObjekt, istText } from "./typen.ts";

export interface Befund {
  fehler: string[];
  warnungen: string[];
}

/** Prüft `quellen` (Warnung, wenn fehlend) und `bilder` (alt-Text Pflicht). */
export function pruefeAnhaenge(
  quellen: unknown,
  bilder: unknown,
): Befund {
  const befund: Befund = { fehler: [], warnungen: [] };

  if (quellen === undefined) {
    befund.warnungen.push("keine Quellen angegeben");
  } else if (!Array.isArray(quellen)) {
    befund.fehler.push("quellen ist keine Liste");
  } else {
    quellen.forEach((q, i) => {
      if (!istObjekt(q) || !istText(q.titel) || !istText(q.url)) {
        befund.fehler.push(`quellen[${i}]: titel oder url fehlt`);
      } else if (!/^https?:\/\//.test(q.url)) {
        befund.fehler.push(
          `quellen[${i}]: url muss mit https:// oder http:// beginnen`,
        );
      }
    });
  }

  if (bilder !== undefined) {
    if (!Array.isArray(bilder)) {
      befund.fehler.push("bilder ist keine Liste");
    } else {
      bilder.forEach((b, i) => {
        if (!istObjekt(b) || !istText(b.datei) || !istText(b.alt)) {
          befund.fehler.push(`bilder[${i}]: datei oder alt fehlt`);
        }
      });
    }
  }
  return befund;
}
