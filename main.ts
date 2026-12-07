// MAGPIE LANE hand-in program (Node 22, standard library only).
// It copies the static game (game/) and its screenshots (screenshots/) into the output directory and writes
// dossier.json with the kit's vendored buildDossier, so the judge sees exactly what this repository ships.
// The grader's output directory is /output; MAKEFUN_OUTPUT_DIR replaces it for a local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps: 160 KiB of source text for the judge, at most 4 screenshots of 256 KiB,
// and the game folder's own file, byte and path limits.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  const shots = join(repoRoot, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(outDir, 'screenshots'), { recursive: true });
}

function writeDossier(): void {
  try {
    writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  } catch (err) {
    if (!(err instanceof DossierError)) throw err;
    console.error(`main.ts: Magpie Lane's dossier was refused: ${err.message}`);
    process.exitCode = 1;
  }
}

copyEntry();
writeDossier();
