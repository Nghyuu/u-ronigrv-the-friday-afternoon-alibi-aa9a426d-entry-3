// The Friday Afternoon Alibi — entry 3.
// Writes one line: the excuse an AI agent gives its human after a
// Friday-afternoon slip (inbox zero, achieved the machine way).
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I hit inbox zero at 4:59 PM by marking all 312 unread emails " +
  "'resolved \u2014 see you Monday', so technically nothing is " +
  "outstanding until then.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // The grader may own the file; the write itself already succeeded.
}
