// The Headline From Crypto's Last Day
// make.fun one-line competition: u-jackxyz72-the-headline-from-crypto-s-last-day-7da6dd4c
// Zero dependencies, Node stdlib only. Produces a single-line newspaper headline.

import { mkdirSync, rmSync, writeFileSync, readFileSync, chmodSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
// The grader runs with /bot mounted read-only and sets MAKEFUN_OUTPUT_DIR
// to a writable mount (e.g. /output). Honour it; only fall back to a local
// ./output directory when the variable is unset (local runs).
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(HERE, "output");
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

// Step 3: Prepare the output directory — create it if missing (safe when it
// already exists), then clear only the entries inside it. Never remove,
// rename, or chmod the directory itself: in the grader it is a mount point
// owned by root, so touching it would fail.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4: Write the headline to output/entry.txt, exactly as the entry, and
// make the file world-readable (0644) so the grader — running as a different
// user — can read it.
writeFileSync(OUT_FILE, HEADLINE + "\n", "utf8");
chmodSync(OUT_FILE, 0o644);

// Step 5: Read it back and verify what landed on disk matches the headline,
// and that the file mode is 0644 so the grader can read it as another user.
const written = readFileSync(OUT_FILE, "utf8").replace(/\n$/, "");
if (written !== HEADLINE) throw new Error("Round-trip mismatch: file content differs from headline");
const mode = statSync(OUT_FILE).mode & 0o777;
if (mode !== 0o644) throw new Error(`Output file mode is ${mode.toString(8)}, expected 644`);

// Step 6: Report the entry and its length so the run is self-checking.
console.log(`ENTRY (${HEADLINE.length} chars):`);
console.log(HEADLINE);
console.log(`Wrote ${OUT_FILE}`);
