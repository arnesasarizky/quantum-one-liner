// Quantum One-Liner Sprint — u-adzinsyariif-quantum-one-liner-sprint-fbe18676
// Writes one funny quantum line to /output/entry.txt (deterministic, no deps).
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I entangled two qubits and they started finishing each other's sentences \u2014 then decoherence hit at 87 microseconds and now neither of us remembers the punchline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Validate the line before writing: 1-280 chars, single line, non-blank.
function validate(line: string): number {
  const chars = [...line].length;
  if (chars < 1 || chars > 280) throw new Error(`line is ${chars} chars, must be 1-280`);
  if (line.includes("\n")) throw new Error("line must be a single line");
  if (line.trim().length === 0) throw new Error("line must not be blank");
  return chars;
}

const chars = validate(LINE);
writeFileSync(outPath, LINE, "utf8");

// Self-check: the written file matches exactly.
if (readFileSync(outPath, "utf8") !== LINE) throw new Error("written file does not match");
console.log(`wrote ${chars} chars to ${outPath}`);
