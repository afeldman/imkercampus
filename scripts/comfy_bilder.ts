import { abschnitt, baueWorkflow } from "../lib/bilder/comfy_workflow.ts";
import { fnv1a } from "../lib/selbsttest/hash.ts";

/**
 * Erzeugt Kapitelbilder über die lokale ComfyUI-API.
 * Aufruf: deno task bilder:erzeugen [--neu] [--seed=N] [name ...]
 * Ohne Namen: alle Prompts, deren JPEG in src/bilder/ fehlt.
 */
const API = Deno.env.get("COMFY_URL") ?? "http://127.0.0.1:8188";
const args = Deno.args.filter((a) => !a.startsWith("--"));
const neu = Deno.args.includes("--neu");
const seedArg = Deno.args.find((a) => a.startsWith("--seed="));

const namen = args.length ? args : await allePrompts();
for (const name of namen) {
  const ziel = `src/bilder/${name}.jpg`;
  if (!neu && await existiert(ziel)) continue;
  const md = await Deno.readTextFile(`bilder/prompts/${name}.md`);
  const prompt = abschnitt(md, "Prompt");
  if (!prompt) throw new Error(`${name}: kein Abschnitt Prompt`);
  const seed = seedArg ? Number(seedArg.slice(7)) : fnv1a(name);
  const wf = baueWorkflow({
    prompt,
    negativ: abschnitt(md, "Negativ") ?? "",
    seed,
    name,
  });
  const start = Date.now();
  const png = await erzeuge(wf);
  await Deno.mkdir("bilder/roh", { recursive: true });
  await Deno.writeFile(`bilder/roh/${name}.png`, png);
  await jpeg(`bilder/roh/${name}.png`, ziel);
  console.log(`${name}: ${((Date.now() - start) / 1000).toFixed(0)} s`);
}

async function erzeuge(workflow: unknown): Promise<Uint8Array> {
  const res = await fetch(`${API}/prompt`, {
    method: "POST",
    body: JSON.stringify({ prompt: workflow }),
  });
  if (!res.ok) throw new Error(`ComfyUI: ${res.status} ${await res.text()}`);
  const { prompt_id } = await res.json();
  for (;;) {
    await new Promise((r) => setTimeout(r, 2000));
    const h = await (await fetch(`${API}/history/${prompt_id}`)).json();
    const eintrag = h[prompt_id];
    if (!eintrag) continue;
    if (eintrag.status?.status_str === "error") {
      throw new Error(JSON.stringify(eintrag.status.messages));
    }
    const bild = eintrag.outputs?.save?.images?.[0];
    if (!bild) continue;
    const q = new URLSearchParams(bild).toString();
    return new Uint8Array(
      await (await fetch(`${API}/view?${q}`)).arrayBuffer(),
    );
  }
}

async function jpeg(von: string, nach: string) {
  const cmd = new Deno.Command("sips", {
    args: [
      "-s",
      "format",
      "jpeg",
      "-s",
      "formatOptions",
      "70",
      "--resampleWidth",
      "1200",
      von,
      "--out",
      nach,
    ],
    stdout: "null",
  });
  const { success } = await cmd.output();
  if (!success) throw new Error(`sips fehlgeschlagen: ${von}`);
}

async function allePrompts(): Promise<string[]> {
  const namen: string[] = [];
  for await (const e of Deno.readDir("bilder/prompts")) {
    if (e.name.endsWith(".md")) namen.push(e.name.slice(0, -3));
  }
  return namen.sort();
}

async function existiert(pfad: string): Promise<boolean> {
  try {
    await Deno.stat(pfad);
    return true;
  } catch {
    return false;
  }
}
