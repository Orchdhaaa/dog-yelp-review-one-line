import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review = [
  "3 stars: he rehearses quitting his job on me nightly, still goes in,",
  "and pays for my silence in sandwich corners. His secret is safe.",
].join(" ");

if (review.length < 1 || review.length > 199 || review.includes("\n")) {
  throw new Error(`entry must be one line of 1-199 chars, got ${review.length}`);
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
