import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fourth opening at 2 AM: Leo ate Mom's flan, so I've removed him from this chat.";

if (line.length < 1 || line.length > 180) {
  throw new Error("entry line outside the 1-180 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
