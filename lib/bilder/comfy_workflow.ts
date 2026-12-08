/** Abschnitt unter `## <titel>` bis zur nächsten Überschrift, ohne Rand. */
export function abschnitt(markdown: string, titel: string): string | undefined {
  const re = new RegExp(
    `^## ${titel}\\s*\\n([\\s\\S]*?)(?=\\n## |(?![\\s\\S]))`,
    "m",
  );
  const text = markdown.match(re)?.[1].trim();
  return text ? text.replace(/\s*\n\s*/g, " ") : undefined;
}

export interface BildAuftrag {
  prompt: string;
  negativ: string;
  seed: number;
  name: string;
  schritte?: number;
  cfg?: number;
  breite?: number;
  hoehe?: number;
}

/** ComfyUI-API-Workflow für FLUX.2 Klein 4B (Base, mit CFG). */
export function baueWorkflow(a: BildAuftrag): Record<string, unknown> {
  const breite = a.breite ?? 1536;
  const hoehe = a.hoehe ?? 1024;
  const schritte = a.schritte ?? 28;
  return {
    unet: knoten("UNETLoader", {
      unet_name: "flux-2-klein-base-4b.safetensors",
      weight_dtype: "default",
    }),
    clip: knoten("CLIPLoader", {
      clip_name: "qwen_3_4b.safetensors",
      type: "flux2",
    }),
    vae: knoten("VAELoader", { vae_name: "flux2-vae.safetensors" }),
    pos: knoten("CLIPTextEncode", { text: a.prompt, clip: ["clip", 0] }),
    neg: knoten("CLIPTextEncode", { text: a.negativ, clip: ["clip", 0] }),
    guider: knoten("CFGGuider", {
      model: ["unet", 0],
      positive: ["pos", 0],
      negative: ["neg", 0],
      cfg: a.cfg ?? 4,
    }),
    noise: knoten("RandomNoise", { noise_seed: a.seed }),
    sampler: knoten("KSamplerSelect", { sampler_name: "euler" }),
    sigmas: knoten("Flux2Scheduler", {
      steps: schritte,
      width: breite,
      height: hoehe,
    }),
    latent: knoten("EmptyFlux2LatentImage", {
      width: breite,
      height: hoehe,
      batch_size: 1,
    }),
    sample: knoten("SamplerCustomAdvanced", {
      noise: ["noise", 0],
      guider: ["guider", 0],
      sampler: ["sampler", 0],
      sigmas: ["sigmas", 0],
      latent_image: ["latent", 0],
    }),
    decode: knoten("VAEDecode", { samples: ["sample", 0], vae: ["vae", 0] }),
    save: knoten("SaveImage", {
      images: ["decode", 0],
      filename_prefix: `imkercampus/${a.name}`,
    }),
  };
}

function knoten(class_type: string, inputs: Record<string, unknown>) {
  return { class_type, inputs };
}
