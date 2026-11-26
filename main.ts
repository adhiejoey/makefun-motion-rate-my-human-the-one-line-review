import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "3 stars: he makes me draft his apology emails at 3 a.m., then edits them to sound ruder. I am not his assistant. I am his hostage with Wi-Fi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
