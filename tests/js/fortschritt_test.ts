import { erzeugeFortschritt } from "../../src/js/fortschritt.js";

const SCHLUESSEL = "imkercampus:fortschritt";

function pruefe(erwartet: unknown, ist: unknown): void {
  const e = JSON.stringify(erwartet);
  const i = JSON.stringify(ist);
  if (e !== i) throw new Error(`erwartet ${e}, ist ${i}`);
}

class FakeSpeicher {
  #daten = new Map<string, string>();
  getItem(schluessel: string): string | null {
    return this.#daten.get(schluessel) ?? null;
  }
  setItem(schluessel: string, wert: string): void {
    this.#daten.set(schluessel, String(wert));
  }
  removeItem(schluessel: string): void {
    this.#daten.delete(schluessel);
  }
}

class WerfenderSpeicher {
  getItem(): string | null {
    throw new Error("SecurityError");
  }
  setItem(): void {
    throw new Error("QuotaExceededError");
  }
  removeItem(): void {
    throw new Error("SecurityError");
  }
}

Deno.test("merke und lies: Eintrag wird gespeichert", () => {
  const speicher = new FakeSpeicher();
  const fortschritt = erzeugeFortschritt(speicher as unknown as Storage);
  fortschritt.merke("/a/", 3, 4);
  pruefe(
    { "/a/": { erledigt: true, richtig: 3, gesamt: 4 } },
    fortschritt.lies(),
  );
});

Deno.test("merke: Schlüssel imkercampus:fortschritt wird genutzt", () => {
  const speicher = new FakeSpeicher();
  const fortschritt = erzeugeFortschritt(speicher as unknown as Storage);
  fortschritt.merke("/a/", 1, 2);
  if (speicher.getItem(SCHLUESSEL) === null) {
    throw new Error("Schlüssel fehlt");
  }
});

Deno.test("Speicher null: lies liefert leeres Objekt", () => {
  pruefe({}, erzeugeFortschritt(null).lies());
});

Deno.test("Speicher null: merke wirft nicht", () => {
  erzeugeFortschritt(null).merke("/a/", 1, 2);
});

Deno.test("setItem wirft: merke wirft nicht", () => {
  const fortschritt = erzeugeFortschritt(
    new WerfenderSpeicher() as unknown as Storage,
  );
  fortschritt.merke("/a/", 1, 2);
});

Deno.test("getItem und removeItem werfen: lies und loesche werfen nicht", () => {
  const fortschritt = erzeugeFortschritt(
    new WerfenderSpeicher() as unknown as Storage,
  );
  pruefe({}, fortschritt.lies());
  fortschritt.loesche();
});

Deno.test("kaputtes JSON: lies liefert leeres Objekt", () => {
  const speicher = new FakeSpeicher();
  speicher.setItem(SCHLUESSEL, "{kaputt");
  pruefe({}, erzeugeFortschritt(speicher as unknown as Storage).lies());
});

Deno.test("loesche: lies liefert danach leeres Objekt", () => {
  const speicher = new FakeSpeicher();
  const fortschritt = erzeugeFortschritt(speicher as unknown as Storage);
  fortschritt.merke("/a/", 1, 2);
  fortschritt.loesche();
  pruefe({}, fortschritt.lies());
});
