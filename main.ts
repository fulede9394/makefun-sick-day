// Sick-day excuse generator.
//
// One line, delivered with a straight face. The joke is assembled from
// three beats — the refusal, the evidence, the verdict — so the wording
// can be tuned beat by beat without touching the plumbing below.

import * as fs from "node:fs";
import * as path from "node:path";

const CAP = 160;

const beats: string[] = [
  "Can't come in today:",
  "I checked my temperature with the meat thermometer",
  "and I'm a perfect medium-rare,",
  "and the instructions say to let me rest before serving.",
];

function assemble(parts: string[]): string {
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

function checkLength(text: string): void {
  if (text.length === 0) {
    throw new Error("excuse came out empty");
  }
  if (text.length > CAP) {
    throw new Error(`excuse is ${text.length} chars, cap is ${CAP}`);
  }
}

function deliver(text: string): string {
  const candidates = ["/output", path.join(process.cwd(), "output")];
  let lastError: unknown = null;
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      const target = path.join(dir, "entry.txt");
      fs.writeFileSync(target, text + "\n", "utf8");
      return target;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError instanceof Error ? lastError : new Error("no writable output dir");
}

const excuse = assemble(beats);
checkLength(excuse);
const writtenTo = deliver(excuse);
console.log(`${excuse.length} chars -> ${writtenTo}`);
console.log(excuse);
