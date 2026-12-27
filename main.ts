// The joke: a long typing burst makes the narrator brace for a serious
// message — pausing a game and removing a headset (the one personal
// detail) — but the dots vanish, ghosting him before any words arrive.
const fs = require("node:fs");
const path = require("node:path");

const LINE =
  "He typed so long I paused my game, took off my headset, and rehearsed an apology — then the dots left without saying goodbye either.";

function main(): void {
  if (LINE.length === 0 || LINE.length > 140) {
    throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), LINE, "utf8");
}

main();
