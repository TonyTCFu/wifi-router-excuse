import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "I dropped you for 38 seconds at 4:07 — you called me 'the internet box' in front of the smart TV. Wi-Fi's 'Greg' now.";

// Approved 2026-12-25: comment-only change, entry unchanged.
// Gate: entry must be <= 160 characters; verified by running node main.ts.
const LIMIT = 160;

if (ENTRY.length > LIMIT) {
  throw new Error(`Entry is ${ENTRY.length} characters; limit is ${LIMIT}.`);
}

const fallbackDir = join(dirname(fileURLToPath(import.meta.url)), "output");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? fallbackDir;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`${ENTRY.length}/${LIMIT} characters`);
console.log(ENTRY);
