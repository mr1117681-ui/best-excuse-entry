// Best Excuse Wins — writes one killer excuse line to /output/entry.txt.
//
// The line is a single sentence, 119 characters, inside the gate's
// 1-140 character window. It stays on the subject (a missed deadline),
// sounds like something said out loud, and earns the laugh from a
// sharp, unexpected turn: the work was done, the cat did the sending.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I finished it on time, then my cat sat on the keyboard and sent " +
  "the draft to my boss with the subject line 'asdfghjkl'.";

// Gate: the entry must be 1-140 characters of non-blank UTF-8 text.
// Fail loudly instead of shipping a line the gate would refuse.
if (excuse.length < 1 || excuse.length > 140 || excuse.trim() === "") {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1-140 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// Exactly one line: the excuse plus a trailing newline, nothing else.
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
