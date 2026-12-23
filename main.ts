import fs from "node:fs";
import path from "node:path";

// One sentence: the funniest excuse for leaving someone on read.
const entry =
  "I saw it, composed a perfect reply in my head, and my brain filed it under sent while I was still holding the phone.";

export function validateEntry(line: string): string[] {
  const problems: string[] = [];
  if (line.length < 1 || line.length > 180) {
    problems.push(`must be 1-180 characters, got ${line.length}`);
  }
  if (line.includes("\n")) problems.push("must be exactly one line");
  if (line !== line.trim()) problems.push("must not have surrounding whitespace");
  if (/ {2,}/.test(line)) problems.push("must not contain double spaces");
  if (line.includes("\t")) problems.push("must not contain tabs");
  if (!/[.!?]$/.test(line)) problems.push("must end with sentence punctuation");
  if ((line.match(/[.!?](\s|$)/g) ?? []).length !== 1) {
    problems.push("must be exactly one sentence");
  }
  if (!/reply|sent/.test(line)) problems.push("must excuse the missing reply");
  if (/https?:|#|@/.test(line)) problems.push("must not contain URLs, hashtags or handles");
  if (/[.!?]{2,}/.test(line)) problems.push("must not contain repeated terminal punctuation");
  if (/^["']|["']$/.test(line)) problems.push("must not be wrapped in quotes");
  return problems;
}

const problems = validateEntry(entry);
if (problems.length > 0) {
  throw new Error(`Invalid entry: ${problems.join("; ")}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`Characters: ${entry.length} of 180`);
