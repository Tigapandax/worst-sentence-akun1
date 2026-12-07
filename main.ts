import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX = 280;
const ENTRY =
  "Quick question: why does isAdmin check the user's first name, and which customers has that let in so far?";

function validate(text: string): void {
  if (typeof text !== "string" || text.trim().length === 0) throw new Error("entry must be non-empty text");
  if (text.length > MAX) throw new Error(`entry is ${text.length} chars, gate allows ${MAX}`);
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
}

function selfTest(): void {
  const invalid = ["", "   ", "x".repeat(MAX + 1), "two\nlines"];
  for (const bad of invalid) {
    let threw = false;
    try { validate(bad); } catch { threw = true; }
    if (!threw) throw new Error("self-test failed: invalid case passed");
  }
  validate(ENTRY);
}

selfTest();
validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) throw new Error("read-back mismatch");
console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
