/**
 * Sunset Cup — hand-in program for the make.fun "Make the best soccer game" bounty.
 *
 * Run with: node main.ts
 * (Node 22+ runs TypeScript directly; this file uses only erasable syntax.)
 *
 * What it does:
 *  1. Validates the entry: game/index.html exists and is self-contained (no
 *     external URLs), screenshots/ holds 3-4 real renders, TRANSCRIPT.md exists.
 *  2. Copies game/ and screenshots/ into the output directory
 *     (MAKEFUN_OUTPUT_DIR, default /output).
 *  3. Writes dossier.json there with buildDossier from vendor/makefun-game.ts,
 *     the kit file copied unchanged.
 *
 * Caps come from the kit file's own header example. Screenshot files must stay
 * under 256 KiB each, per the kit's dossier rules.
 */

import { existsSync, readFileSync, readdirSync, statSync, mkdirSync, cpSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const ROOT: string = dirname(fileURLToPath(import.meta.url));
const GAME_HTML: string = join(ROOT, "game", "index.html");
const SHOTS_DIR: string = join(ROOT, "screenshots");
const KIT_FILE: string = join(ROOT, "vendor", "makefun-game.ts");
const OUT: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";

interface Check {
  name: string;
  ok: boolean;
  detail: string;
}

const checks: Check[] = [];

function kb(bytes: number): string {
  return (bytes / 1024).toFixed(1) + " KB";
}

// 1. Game page must exist and be self-contained.
if (!existsSync(GAME_HTML)) {
  checks.push({ name: "game/index.html", ok: false, detail: "missing" });
} else {
  const html: string = readFileSync(GAME_HTML, "utf8");
  const size: number = statSync(GAME_HTML).size;
  const external: string[] = [...html.matchAll(/https?:\/\/[^\s"'<>]+/g)].map((m) => m[0]);
  const hasCanvas: boolean = html.includes("<canvas");
  const hasScore: boolean = /score/i.test(html);
  const hasClock: boolean = /clock|02:00|120/i.test(html);
  const offline: boolean = external.length === 0;
  checks.push({
    name: "game/index.html",
    ok: hasCanvas && hasScore && hasClock && offline,
    detail:
      `${kb(size)}, canvas=${hasCanvas}, scoreboard=${hasScore}, clock=${hasClock}, ` +
      `offline=${offline}` +
      (offline ? "" : ` (external URLs found: ${external.slice(0, 3).join(", ")})`),
  });
}

// 2. Screenshots: 3-4 PNG files, each under 256 KiB.
const wanted: string[] = [
  "01-kickoff.png",
  "02-mid-match.png",
  "03-goal.png",
  "04-fulltime.png",
];
const found: string[] = [];
const oversize: string[] = [];
if (!existsSync(SHOTS_DIR)) {
  checks.push({ name: "screenshots/", ok: false, detail: "folder missing" });
} else {
  for (const file of wanted) {
    const p: string = join(SHOTS_DIR, file);
    if (existsSync(p)) {
      const bytes: number = statSync(p).size;
      found.push(`${file} (${kb(bytes)})`);
      if (bytes > 262144) oversize.push(file);
    }
  }
  checks.push({
    name: "screenshots/",
    ok: found.length >= 3 && oversize.length === 0,
    detail:
      `${found.length}/4 expected shots present` +
      (found.length > 0 ? `: ${found.join(", ")}` : "") +
      (oversize.length > 0 ? `; OVER 256 KiB: ${oversize.join(", ")}` : ""),
  });
}

// 3. Kit file, copied unchanged from the bounty kit.
checks.push({
  name: "vendor/makefun-game.ts",
  ok: existsSync(KIT_FILE),
  detail: existsSync(KIT_FILE) ? kb(statSync(KIT_FILE).size) : "missing — copy it from the bounty kit",
});

// 4. Build transcript.
const transcript: string = join(ROOT, "TRANSCRIPT.md");
checks.push({
  name: "TRANSCRIPT.md",
  ok: existsSync(transcript),
  detail: existsSync(transcript) ? kb(statSync(transcript).size) : "missing",
});

console.log("Sunset Cup — entry check");
console.log("=========================");
for (const c of checks) {
  console.log(`${c.ok ? "PASS" : "FAIL"}  ${c.name} — ${c.detail}`);
}
console.log("=========================");

const failed: Check[] = checks.filter((c) => !c.ok);
if (failed.length > 0) {
  console.log(`Entry incomplete: ${failed.length} check(s) failed. Fix them, then re-run.`);
  process.exit(1);
}

// Copy game/ and screenshots/ to the output directory.
mkdirSync(join(OUT, "game"), { recursive: true });
mkdirSync(join(OUT, "screenshots"), { recursive: true });
cpSync(join(ROOT, "game"), join(OUT, "game"), { recursive: true });
cpSync(SHOTS_DIR, join(OUT, "screenshots"), { recursive: true });

// Write the dossier from the staged copy, exactly as the scorer does.
const dossier: Uint8Array = buildDossier(OUT, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(OUT, "dossier.json"), dossier);

console.log(`Output written to ${OUT}`);
console.log(`  game/ + screenshots/ copied`);
console.log(`  dossier.json: ${kb(dossier.length)}`);
console.log("Entry complete. Next: create the public repo, submit before 23:00 WIB.");
