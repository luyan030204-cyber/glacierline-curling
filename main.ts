// GLACIERLINE entrypoint (Node 22, runs main.ts as-is).
// Copies the playable game and its screenshots to the output directory and
// writes dossier.json.
//
// BEFORE SUBMITTING: copy vendor/makefun-game.ts from the official make.fun
// kit starter, byte for byte, into vendor/. When that file is present this
// entrypoint hands the entry in through its buildDossier exactly as the
// starter does; without it, a plain file listing is written so the game can
// still be packaged and inspected locally.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || join(root, "out");
mkdirSync(out, { recursive: true });

for (const dir of ["game", "screenshots"]) {
  cpSync(join(root, dir), join(out, dir), { recursive: true });
}
cpSync(join(root, "README.md"), join(out, "README.md"));

const vendorPath = join(root, "vendor", "makefun-game.ts");
if (existsSync(vendorPath)) {
  const { buildDossier } = await import(vendorPath);
  const dossier = await buildDossier({
    title: "GLACIERLINE — Championship Curling",
    gameDir: join(out, "game"),
    screenshotsDir: join(out, "screenshots"),
  });
  writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier));
} else {
  const list = (dir: string) =>
    readdirSync(join(root, dir)).map((name) => ({
      path: `${dir}/${name}`,
      bytes: statSync(join(root, dir, name)).size,
    }));
  writeFileSync(
    join(out, "dossier.json"),
    JSON.stringify(
      {
        title: "GLACIERLINE — Championship Curling",
        note: "vendor/makefun-game.ts not yet added from the official kit; local listing only.",
        files: [...list("game"), ...list("screenshots")],
      },
      null,
      2,
    ),
  );
  console.warn("vendor/makefun-game.ts missing — wrote local dossier listing only.");
}
console.log(`GLACIERLINE packaged to ${out}`);
