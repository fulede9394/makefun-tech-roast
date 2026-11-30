// One-Line Tech Roast — entry program
// Writes a single roast of autocorrect to /output/entry.txt
import { mkdir, writeFile } from "node:fs/promises";
import * as path from "node:path";

const roastConfig = {
  // One tight jab: autocorrect quietly understands the meeting better than we do.
  text: "My phone autocorrected 'meeting' to 'melting' — honestly, it understood the assignment.",
  minChars: 1,
  maxChars: 160,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(candidate: string): void {
  // Gate mirror: 1-160 chars, not only whitespace (matches the kit gate).
  // Single-line check keeps the entry one breath, as the judge reads it.
  const trimmed = candidate.trim();
  if (trimmed.length === 0) throw new Error("roast is empty");
  if (candidate.length < roastConfig.minChars || candidate.length > roastConfig.maxChars) {
    throw new Error(
      `roast length ${candidate.length} outside ${roastConfig.minChars}-${roastConfig.maxChars}`,
    );
  }
  if (candidate.includes("\n")) throw new Error("roast must be a single line");
}

async function main(): Promise<void> {
  validate(roastConfig.text);
  const outDir = resolveOutputDir();
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, roastConfig.fileName), roastConfig.text, "utf8");
}

await main();
