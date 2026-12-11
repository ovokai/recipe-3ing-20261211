// One-line entry: a 3-ingredient home recipe that tastes expensive.
// Deterministic, zero dependencies, Node standard library only.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Charred cabbage wedges: cabbage, butter, lemon — sear cut sides nearly black in a dry pan, baste in nut-brown butter, lemon last; silky, steakhouse-sweet.";

function outputDir(): string {
  // Grader sets MAKEFUN_OUTPUT_DIR; fall back to /output, then ./output.
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  chmodSync(file, 0o644);
}

function main(): void {
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry line length ${LINE.length} out of range`);
  }
  try {
    writeEntry(outputDir());
  } catch (err) {
    if (process.env.MAKEFUN_OUTPUT_DIR) throw err;
    writeEntry("./output");
  }
}

main();
