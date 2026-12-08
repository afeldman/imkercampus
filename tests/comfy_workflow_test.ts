import { assert } from "./helpers.ts";
import { abschnitt, baueWorkflow } from "../lib/bilder/comfy_workflow.ts";

const md = `# Bild

## Prompt

Zeile eins
zeile zwei.

## Negativ

Cartoon; text.
`;

Deno.test("abschnitt liest Abschnitte einzeilig", () => {
  assert(abschnitt(md, "Prompt") === "Zeile eins zeile zwei.", "Prompt");
  assert(abschnitt(md, "Negativ") === "Cartoon; text.", "Negativ");
  assert(abschnitt(md, "Fehlt") === undefined, "fehlender Abschnitt");
});

Deno.test("baueWorkflow verdrahtet FLUX.2-Knoten", () => {
  const wf = baueWorkflow({
    prompt: "p",
    negativ: "n",
    seed: 7,
    name: "x",
  }) as Record<string, { inputs: Record<string, unknown> }>;
  assert(wf.clip.inputs.type === "flux2", "CLIP-Typ flux2");
  assert(wf.latent.inputs.width === 1536, "Breite 1536");
  assert(wf.latent.inputs.height === 1024, "Höhe 1024");
  assert(wf.noise.inputs.noise_seed === 7, "Seed");
  assert(wf.save.inputs.filename_prefix === "imkercampus/x", "Präfix");
  assert(
    JSON.stringify(wf.guider.inputs.negative) === '["neg",0]',
    "Negativ verdrahtet",
  );
});
