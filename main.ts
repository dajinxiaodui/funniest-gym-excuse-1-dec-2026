// Entry for u-ronigrv-the-funniest-gym-excuse-59c7324c: writes one funny
// one-line excuse for skipping the gym today to /output/entry.txt.
// Deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

// One original gym excuse. The humour is in the twist: everything is
// ready for the gym, then a mundane deadline — leftover pizza expiring
// today — wins, and the payoff lands on the last few words.
const line =
  "My gym bag is packed, my shoes are on, and the fridge just reminded me the leftover pizza expires today — some sacrifices can't wait.";

// Gate: entry.txt must be UTF-8 text of 1 to 200 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 200, `entry.txt gate is 1-200 characters; this excuse is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, line + "\n", "utf8");

// Read-back verification: confirm what was written is exactly the line
// we intended, still inside the gate, and a single line.
const written = readFileSync(outPath, "utf8");
assert.equal(written, line + "\n", "entry.txt read-back does not match the excuse line");
assert.equal(written.trim().split("\n").length, 1, "entry.txt must be a single line");
assert.ok(written.trim().length >= 1 && written.trim().length <= 200, "entry.txt read-back outside the 1-200 character gate");
console.error(`wrote ${outPath}: ${written.trim().length} characters, 1 line`);
