// Empty Mug, 3 PM — one text, 160 characters.
// Writes the mug's text message to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output when graded).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "hey. it's 3pm, you're yawning, i'm empty, and all i've held since 9am is a ring stain and a grudge. refill me, please, and i'll drop one of them.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), text + "\n", "utf8");
