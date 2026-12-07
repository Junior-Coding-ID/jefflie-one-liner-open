// Jefflie One-Liner Open — The Funniest AI Agent Joke.
// Copies the locked one-liner from entry.txt (sitting next to this file)
// byte-for-byte to /output/entry.txt, then self-checks the copy.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoDir, "entry.txt");

// Read the entry as raw bytes so the copy stays byte-identical.
const sourceBytes = readFileSync(sourcePath);
const text = sourceBytes.toString("utf8");
console.log(`read ${sourceBytes.length} bytes from entry.txt`);

// Write the entry byte-for-byte. /output is a grader bind-mount:
// never remove the directory itself, only write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sourceBytes);

// Read the copy back and self-check it against the repo file.
const written = readFileSync("/output/entry.txt");
const writtenText = written.toString("utf8");
const lines = writtenText.split("\n");

if (!written.equals(sourceBytes)) {
  throw new Error("self-check failed: /output/entry.txt is not byte-identical to entry.txt");
}
if (text.length !== 103) {
  throw new Error(`self-check failed: expected 103 characters, got ${text.length}`);
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`self-check failed: length ${text.length} outside 1-280`);
}
if (lines.length !== 1) {
  throw new Error(`self-check failed: expected 1 line, got ${lines.length}`);
}
if (writtenText.endsWith("\n")) {
  throw new Error("self-check failed: trailing newline found");
}
if (writtenText.includes("\r")) {
  throw new Error("self-check failed: carriage return found");
}
if (writtenText.length !== 103) {
  throw new Error(`self-check failed: written copy is ${writtenText.length} characters, expected 103`);
}

console.log(`OK ${text.length}`);
