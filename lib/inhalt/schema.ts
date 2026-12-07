/** Kurs-Slugs in Anzeigereihenfolge. Quelle der Wahrheit für `kurs`. */
export const KURSE = [
  "bienen-entdecken",
  "bienenweide",
  "imkern-lernen",
  "bienengesundheit",
  "honig",
] as const;

export type KursSlug = typeof KURSE[number];

export type Status = "entwurf-ki" | "geprueft";

export interface Quelle {
  titel: string;
  url: string;
}

export interface Frage {
  frage: string;
  typ: "einfach" | "mehrfach";
  optionen: string[];
  richtig: number[];
  erklaerung: string;
}

export interface Kapitel {
  title: string;
  kurs: KursSlug;
  reihenfolge: number;
  zielgruppe: string[];
  status: Status;
  geprueft_von?: string;
  geprueft_am?: string;
  quellen?: Quelle[];
  heikel?: boolean;
  bilder?: { datei: string; alt: string }[];
  selbsttest?: Frage[];
}
