import type { KursDaten } from "../../lib/kurse/kurs_daten.ts";

/** Erzeugt je Kurs die Seite `/themen/<slug>/`. Kapitel holt das Layout selbst. */
export default function* ({ kurse }: { kurse: KursDaten[] }) {
  for (const kurs of kurse) {
    yield {
      url: `/themen/${kurs.slug}/`,
      title: kurs.titel,
      kursSlug: kurs.slug,
      kurzbeschreibung: kurs.kurzbeschreibung,
      bruecke: kurs.bruecke,
      layout: "layouts/kursseite.vto",
    };
  }
}
