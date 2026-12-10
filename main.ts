// Your Session Has Expired: The One-Line Version That Hurts —
// make.fun round 6 entry. Prints the line and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  'Your session has expired — and "Are you still there?" was the last thing that ever asked.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
