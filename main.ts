import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Router's Alibi — one original line, in the router's own voice.
// The router drops the connection at the worst possible moment and
// explains itself: not a fault, not interference — a petty grievance
// about never being called by its name.
const LINE =
  "I dropped your call because you introduced me as 'the WiFi' again — I have a name, Kevin, and I'd like you to use it.";

function main(): void {
  // Output dir comes from the harness; default keeps local runs simple.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";

  // Gate: 1–140 characters, a single line, not only whitespace.
  // Checked before anything is written, so a bad line never lands.
  if (LINE.length < 1 || LINE.length > 140) {
    throw new Error(`Line must be 1-140 characters, got ${LINE.length}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Line must be a single line, no line breaks allowed");
  }
  if (LINE.trim().length === 0) {
    throw new Error("Line must not be only whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  // Write exactly the line, no trailing newline: the file is the line.
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
  console.log(`Wrote entry.txt (${LINE.length} chars)`);
  console.log(LINE);
}

main();
