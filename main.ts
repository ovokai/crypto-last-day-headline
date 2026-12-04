// The Headline From Crypto's Last Day
// make.fun one-line competition: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// Zero dependencies, Node stdlib only. Produces a single-line newspaper headline.

import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(HERE, "output");
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Step 1: Draft the headline — a newspaper obituary-style front-page line.
// Crypto (Bitcoin) was born in 2009, so it dies aged 17. The joke lands on
// the obituary formula "in lieu of flowers": after seventeen years of magic
// internet money, the family finally asks for something that actually exists.
const HEADLINE =
  "CRYPTO, 17, DIES QUIETLY IN ITS SLEEP; FAMILY ASKS THAT IN LIEU OF FLOWERS, DONATIONS BE SENT IN REAL MONEY";

// Step 2: Validate the entry — it must be exactly one line and at most 200 chars.
// Newspaper headlines run in caps, so also require the entry to be uppercase.
const lines = HEADLINE.split("\n");
if (lines.length !== 1) throw new Error(`Entry must be one line, got ${lines.length}`);
if (HEADLINE.length > 200) throw new Error(`Entry too long: ${HEADLINE.length} chars (max 200)`);
if (HEADLINE.trim().length === 0) throw new Error("Entry must not be empty");
if (HEADLINE !== HEADLINE.toUpperCase()) throw new Error("Headline must be all caps, newspaper style");
if (HEADLINE.split(/\s+/).length < 10) throw new Error("Headline too thin: needs at least 10 words");

// Step 3: Prepare the output directory — clear only its contents, never the
// directory itself, so the sandbox rules are respected.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of (await import("node:fs")).readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4: Write the headline to output/entry.txt, exactly as the entry.
writeFileSync(OUT_FILE, HEADLINE + "\n", "utf8");

// Step 5: Read it back and verify what landed on disk matches the headline.
const written = readFileSync(OUT_FILE, "utf8").replace(/\n$/, "");
if (written !== HEADLINE) throw new Error("Round-trip mismatch: file content differs from headline");

// Step 6: Report the entry and its length so the run is self-checking.
console.log(`ENTRY (${HEADLINE.length} chars):`);
console.log(HEADLINE);
console.log(`Wrote ${OUT_FILE}`);
