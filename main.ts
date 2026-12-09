// SOL Tomorrow: The Sharpest One-Line Call — make.fun entry.
// Writes one exact SOL/USD call for tomorrow plus its single catalyst.
// Node 22 stdlib only. Output: $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), exactly one line, no trailing newline.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $65.00 as the breakout above $63 pulls in momentum buyers and fresh ETF inflows.";

// --- Gate: 1-160 chars, one line, UTF-8, not only whitespace. ---
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single line (no CR or LF allowed)");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

// Resolve output path: env may name the file or its directory.
const rawOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output/entry.txt";
const file = rawOut.endsWith("entry.txt") ? rawOut : join(rawOut, "entry.txt");

mkdirSync(dirname(file), { recursive: true });
writeFileSync(file, ENTRY, "utf8");
chmodSync(file, 0o644);

// --- Round-trip verification: read back and compare byte-identically. ---
const back = readFileSync(file, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip verification failed: entry.txt differs from ENTRY");
}
if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
  throw new Error("round-trip verification failed: byte length mismatch");
}

console.log(`wrote ${file} (${ENTRY.length} chars, verified round-trip)`);
