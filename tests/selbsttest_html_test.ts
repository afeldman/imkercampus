import { readSite } from "./helpers.ts";

const MIT = "themen/bienen-entdecken/01-test-fixture-selbsttest/index.html";
const OHNE = "themen/bienen-entdecken/00-test-fixture/index.html";

function assert(bedingung: unknown, meldung: string): void {
  if (!bedingung) throw new Error(meldung);
}

/** Alle `<fieldset data-frage …>…</fieldset>`-Blöcke einer Seite. */
function fragen(html: string): string[] {
  return [...html.matchAll(/<fieldset[^>]*data-frage[\s\S]*?<\/fieldset>/g)]
    .map((m) => m[0]);
}

Deno.test("Selbsttest: zwei Fragen als fieldset[data-frage]", async () => {
  const html = await readSite(MIT);
  assert(
    fragen(html).length === 2,
    `erwartet 2 Fragen, gefunden ${fragen(html).length}`,
  );
});

Deno.test("Selbsttest: einfach ist radio, mehrfach ist checkbox", async () => {
  const [einfach, mehrfach] = fragen(await readSite(MIT));
  assert(einfach.includes('data-typ="einfach"'), "erste Frage nicht einfach");
  assert(einfach.includes('type="radio"'), "einfach ohne radio");
  assert(!einfach.includes('type="checkbox"'), "einfach mit checkbox");
  assert(
    mehrfach.includes('data-typ="mehrfach"'),
    "zweite Frage nicht mehrfach",
  );
  assert(mehrfach.includes('type="checkbox"'), "mehrfach ohne checkbox");
  assert(!mehrfach.includes('type="radio"'), "mehrfach mit radio");
});

Deno.test("Selbsttest: data-richtig trägt die richtigen Indizes", async () => {
  const [einfach, mehrfach] = fragen(await readSite(MIT));
  assert(einfach.includes('data-richtig="0"'), "einfach: data-richtig fehlt");
  assert(
    mehrfach.includes('data-richtig="2,3"'),
    "mehrfach: data-richtig fehlt",
  );
});

Deno.test("Selbsttest: Lösung als details.loesung mit Erklärung", async () => {
  const html = await readSite(MIT);
  const anzahl = html.match(/<details class="loesung">/g)?.length ?? 0;
  assert(anzahl === 2, `erwartet 2 Lösungen, gefunden ${anzahl}`);
  assert(
    html.includes("Arbeiterinnen sammeln Nektar und Pollen"),
    "Erklärung der ersten Frage fehlt",
  );
});

Deno.test("Selbsttest: Eingaben haben eindeutige id und name, Label umschließt sie", async () => {
  const html = await readSite(MIT);
  const ids = [...html.matchAll(/<input[^>]*\sid="([^"]+)"/g)].map((m) => m[1]);
  assert(ids.length > 0, "keine Eingaben mit id gefunden");
  assert(new Set(ids).size === ids.length, "doppelte input-id");
  const eingaben = html.match(/<input[^>]*type="(radio|checkbox)"/g)?.length ??
    0;
  const umschlossen = html.match(/<label[^>]*>\s*<input/g)?.length ?? 0;
  assert(
    umschlossen === eingaben,
    `${eingaben} Eingaben, nur ${umschlossen} in <label>`,
  );
  const namen = new Set(
    [...html.matchAll(/<input[^>]*name="([^"]+)"/g)].map((m) => m[1]),
  );
  assert(namen.size === 2, `erwartet 2 Gruppen-Namen, gefunden ${namen.size}`);
});

Deno.test("Selbsttest: Kapitel ohne selbsttest hat keinen Quiz-Bereich", async () => {
  const html = await readSite(OHNE);
  assert(
    !html.includes('id="selbsttest"'),
    "id=selbsttest im Kapitel ohne Test",
  );
  assert(!html.includes("selbsttest/ui.js"), "ui.js ohne selbsttest geladen");
  assert(!html.includes("data-frage"), "data-frage ohne selbsttest");
});

Deno.test("Selbsttest: Kapitel mit selbsttest lädt ui.js als Modul und das CSS", async () => {
  const html = await readSite(MIT);
  assert(
    html.includes('<script type="module" src="/js/selbsttest/ui.js">'),
    "ui.js-Modul fehlt",
  );
  assert(
    html.includes('<link rel="stylesheet" href="/css/selbsttest.css">'),
    "selbsttest.css fehlt",
  );
});

/** Paare aus Eingabe-Wert und Optionstext einer Frage-Seite. */
function optionenMitWert(fieldset: string): { wert: number; text: string }[] {
  return [
    ...fieldset.matchAll(
      /<input[^>]*value="(\d+)"[^>]*>\s*<span>([\s\S]*?)<\/span>/g,
    ),
  ].map((m) => ({ wert: Number(m[1]), text: m[2] }));
}

Deno.test("Selbsttest: Mehrfachwahl kündigt mehrere richtige Antworten an", async () => {
  const [einfach, mehrfach] = fragen(await readSite(MIT));
  assert(
    mehrfach.includes(
      '<span class="frage__hinweis">Mehrere Antworten sind richtig.</span>',
    ),
    "Hinweis bei mehrfach fehlt",
  );
  assert(!einfach.includes("frage__hinweis"), "Hinweis bei einfach");
});

Deno.test("Selbsttest: data-richtig zeigt nach dem Mischen auf die richtigen Texte", async () => {
  const [einfach, mehrfach] = fragen(await readSite(MIT));
  const erwartet: [string, string[]][] = [
    [einfach, ["Sie sammeln Nektar und Pollen."]],
    [mehrfach, [
      "Ein Volk hat in der Regel genau eine Königin.",
      "Honig dient den Bienen als Wintervorrat.",
    ]],
  ];
  for (const [fieldset, texte] of erwartet) {
    const optionen = optionenMitWert(fieldset);
    const werte = optionen.map((o) => o.wert);
    assert(
      JSON.stringify(werte) === JSON.stringify(werte.map((_, i) => i)),
      `Werte nicht 0..n-1: ${werte.join(",")}`,
    );
    const richtig = fieldset.match(/data-richtig="([^"]*)"/)?.[1]
      .split(",").map(Number) ?? [];
    const imTest = optionen.filter((o) => richtig.includes(o.wert))
      .map((o) => o.text).sort();
    assert(
      JSON.stringify(imTest) === JSON.stringify([...texte].sort()),
      `data-richtig zeigt auf: ${imTest.join(" | ")}`,
    );
    const loesung =
      [...fieldset.matchAll(/<details[\s\S]*?<\/details>/g)][0][0];
    const liTexte = [...loesung.matchAll(/<li>([\s\S]*?)<\/li>/g)]
      .map((m) => m[1]).sort();
    assert(
      JSON.stringify(liTexte) === JSON.stringify([...texte].sort()),
      "Lösung zeigt falsche Texte",
    );
  }
});
