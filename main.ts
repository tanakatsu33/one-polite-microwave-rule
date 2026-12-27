// make.fun entry: one polite rule for the office microwave.
// Writes a single line (no trailing newline) to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The polite request: say what to do, kindly, up front.
const REQUEST = "Please cover your lunch: ";
// The lid timing: the cost to you is tiny and happens right now.
const TIMING = "ten seconds with a lid now ";
// The payoff: the concrete, slightly funny benefit to the next person.
const PAYOFF = "saves everyone after you from reheating their pasta inside your soup.";

const ENTRY: string = REQUEST + TIMING + PAYOFF;

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry is empty");
  if (/[\r\n\u2028\u2029]/.test(text)) throw new Error("entry contains a line break");
  if (text !== text.trim()) throw new Error("entry has leading or trailing whitespace");
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 160) throw new Error(`entry must be 1-160 characters, got ${chars}`);
}

function main(): void {
  validate(ENTRY);
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outFile = join(outDir, "entry.txt");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, ENTRY, { encoding: "utf8" });
  // Read back to confirm the file holds exactly the entry, byte for byte.
  if (readFileSync(outFile, "utf8") !== ENTRY) throw new Error("written entry does not match");
}

try {
  main();
} catch (err) {
  console.error(`entry: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
