import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line, 24 words: the text a dog sends its owner.
// Beat 1 (ledger): you fake-threw the tennis ball 9 times — counted.
// Beat 2 (revenge): so I buried your car keys by the hydrangeas.
// Beat 3 (third-party evidence): Mrs. Lopez saw nothing — the only witness
// refuses to testify, so the burial site stays secret.
// Hammer: Bring cheese, we negotiate. (ransom terms; the owner cannot
// drive anywhere until the cheese arrives)
const entry =
  "You fake-threw the tennis ball 9 times, so I buried your car keys by the hydrangeas. Mrs. Lopez saw nothing. Bring cheese, we negotiate.";

// Gate self-check: UTF-8 text, 1-160 characters, single line, not blank.
if (
  entry.length < 1 ||
  entry.length > 160 ||
  entry.includes("\n") ||
  entry.trim().length === 0
) {
  console.error(`gate check failed: ${entry.length} chars`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
process.stdout.write(entry);
