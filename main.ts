// Bargain Beacon — hand-in program (main.ts).
// Copies app/ and screenshots/ into the output directory and writes
// /output/dossier.json with buildDossier from vendor/makefun-frontend.ts.
// Standard library only; deterministic: two runs write identical bytes.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here);
const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The gate's own caps, from the competition bundle.
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000
};

function handIn() {
  // Empty the output directory's contents only — never remove outDir
  // itself, since /output is a mount point on the grader (EBUSY).
  mkdirSync(outDir, { recursive: true });
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
  for (const folder of ["app", "screenshots"]) {
    cpSync(join(repoRoot, folder), join(outDir, folder), { recursive: true });
  }
  const dossier = buildDossier(outDir, caps);
  writeFileSync(join(outDir, "dossier.json"), dossier);
  process.stdout.write(`Bargain Beacon handed in: ${dossier.length} bytes of dossier in ${outDir}\n`);
}

handIn();
