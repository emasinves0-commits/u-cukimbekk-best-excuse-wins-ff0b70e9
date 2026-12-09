// Best Excuse Wins — writes one excuse line to entry.txt.
// Revision funnel: live-neighbor diagnosis (rank 90 pack), multi-model
// generation against the ordered judge criteria, then head-to-head
// duels with the house judge model in both orders. The revision angle:
// the excuse itself appoints the speaker to an irreversible role —
// the extension is granted by making its asker the approver.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I asked for a one-day extension, and my boss granted it by making me the person who approves extensions, starting with mine.";

// The gate accepts 1..140 UTF-8 characters; refuse anything outside it
// so a bad edit fails loudly here instead of silently at grading.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`excuse is ${chars} chars, gate allows 1..140`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse is only white space");
  }
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error(`excuse has ${sentences.length} sentences, gate allows 1`);
  }
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    mkdirSync(fromEnv, { recursive: true });
    return fromEnv;
  }
  return process.cwd();
}

function main(): void {
  assertGate(EXCUSE);
  const target = join(outputDir(), "entry.txt");
  writeFileSync(target, EXCUSE + "\n", { mode: 0o644 });
}

main();
