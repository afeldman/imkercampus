import { istObjekt, istText, istTextListe } from "./typen.ts";

/** Prüft die Liste `selbsttest` eines Kapitels. Gibt Fehlermeldungen zurück. */
export function pruefeFragen(selbsttest: unknown): string[] {
  if (selbsttest === undefined) return [];
  if (!Array.isArray(selbsttest)) return ["selbsttest ist keine Liste"];
  return selbsttest.flatMap((frage, i) =>
    pruefeFrage(frage, `selbsttest[${i}]`)
  );
}

function pruefeFrage(frage: unknown, ort: string): string[] {
  if (!istObjekt(frage)) return [`${ort}: keine Frage`];

  const fehler: string[] = [];
  if (!istText(frage.frage)) fehler.push(`${ort}: frage fehlt`);
  if (!istText(frage.erklaerung)) fehler.push(`${ort}: erklaerung fehlt`);

  const optionen = frage.optionen;
  const optionenOk = istTextListe(optionen) && optionen.length >= 2;
  if (!optionenOk) fehler.push(`${ort}: optionen fehlen oder sind zu wenige`);

  const richtig = frage.richtig;
  if (!Array.isArray(richtig) || !richtig.every(Number.isInteger)) {
    fehler.push(`${ort}: richtig muss eine Liste ganzer Zahlen sein`);
    return fehler;
  }
  if (optionenOk && richtig.some((i) => i < 0 || i >= optionen.length)) {
    fehler.push(`${ort}: richtig außerhalb der Optionen`);
  }

  if (frage.typ === "einfach") {
    if (richtig.length !== 1) {
      fehler.push(`${ort}: einfach braucht genau eine richtige Antwort`);
    }
  } else if (frage.typ === "mehrfach") {
    if (richtig.length < 1) {
      fehler.push(`${ort}: mehrfach braucht mindestens eine richtige Antwort`);
    }
  } else {
    fehler.push(`${ort}: typ unbekannt: ${String(frage.typ)}`);
  }
  return fehler;
}
