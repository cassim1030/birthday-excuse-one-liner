// The Funniest One-Line Excuse for Forgetting a Birthday
// slug: u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I didn't forget your birthday; I assigned it to Future Me, and that guy ghosted us both and spent the cake money.";
const GATE = { minChars: 1, maxChars: 200 } as const;

function assertWithinGate(text: string): number {
  const chars = [...text].length;
  if (chars < GATE.minChars || text.trim().length === 0) {
    throw new Error("gate failed: blank entry");
  }
  if (chars > GATE.maxChars) throw new Error(`gate failed: ${chars} chars`);
  if (text.includes("\n")) throw new Error("gate failed: not one line");
  return chars;
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
}

function writeEntry(text: string): number {
  const chars = assertWithinGate(text);
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  return chars;
}

console.log(`entry.txt written: ${writeEntry(ENTRY)} chars`);
