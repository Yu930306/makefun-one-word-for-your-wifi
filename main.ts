import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word for Your Wi-Fi (u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
// The entry is a single word. "Peekaboo": home Wi-Fi appears and vanishes
// for no reason, exactly like the game — full bars in one room, gone in the
// next, back again when you stop looking. It is funny at once, true to how
// home Wi-Fi actually behaves, a fresh angle (a children's game, not the
// usual slow/laggy/dead), and it works as a network name.
// Gate: 1-20 chars, UTF-8, not whitespace-only. "Peekaboo" is 8 chars.
const WORD = "Peekaboo";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
