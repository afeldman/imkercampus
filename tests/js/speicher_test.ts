import { istSpeicherNutzbar } from "../../src/js/speicher.js";

function pruefe(ist: boolean, soll: boolean, meldung: string): void {
  if (ist !== soll) throw new Error(meldung);
}

/** Einfacher Speicher-Ersatz mit `Map`. */
function fakeSpeicher(): Storage & { map: Map<string, string> } {
  const map = new Map<string, string>();
  return {
    map,
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
  } as Storage & { map: Map<string, string> };
}

Deno.test("Speicher: nutzbar, wenn Schreiben klappt", () => {
  pruefe(
    istSpeicherNutzbar(fakeSpeicher()),
    true,
    "funktionierender Speicher gilt als unbrauchbar",
  );
});

Deno.test("Speicher: Schreibtest hinterlässt keine Einträge", () => {
  const s = fakeSpeicher();
  istSpeicherNutzbar(s);
  pruefe(s.map.size === 0, true, `Rest im Speicher: ${[...s.map.keys()]}`);
});

Deno.test("Speicher: wirft beim Schreiben, dann nicht nutzbar", () => {
  const s = fakeSpeicher();
  s.setItem = () => {
    throw new Error("QuotaExceededError");
  };
  pruefe(istSpeicherNutzbar(s), false, "werfender Speicher gilt als nutzbar");
});

Deno.test("Speicher: fehlend (null) ist nicht nutzbar", () => {
  pruefe(istSpeicherNutzbar(null), false, "null gilt als nutzbar");
});
