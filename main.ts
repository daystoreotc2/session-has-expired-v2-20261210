// Your Session Has Expired: The One-Line Version That Hurts
// make.fun entry ($10). The deliverable is a single line, 89 characters:
// the idle-session prompt "Are you still there?" reframed as the last
// evidence that anything ever checked on you — expiry as abandonment,
// not as a security feature.
//
// Runtime contract: print the line to stdout and write it (with a
// trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt. Node stdlib only,
// no network, deterministic, exit 0.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'Your session has expired — and "Are you still there?" was the last thing that ever asked.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
