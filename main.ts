// Calling in sick, but make it a workplace drama at home.
// The excuse is assembled from parts so the wording stays deliberate.

import { mkdirSync as makeDir, writeFileSync as putFile } from "node:fs";
import { join } from "node:path";

const opener = "I can't come in today:";
const culprit = "my cat gave me my performance review at 3 a.m.,";
const verdict = "rated me 'unreliable,'";
const sentence = "and put me on a PIP of opening cans until morale improves.";

function stitch(parts: string[]): string {
  return parts.join(" ");
}

function guardLength(text: string, cap: number): string {
  if (text.length > cap) {
    throw new Error(`excuse runs ${text.length} chars, cap is ${cap}`);
  }
  return text;
}

const excuse = guardLength(stitch([opener, culprit, verdict, sentence]), 160);

function dropOff(body: string): void {
  try {
    makeDir("/output", { recursive: true });
    putFile("/output/entry.txt", body + "\n", "utf8");
  } catch {
    const local = join(process.cwd(), "output");
    makeDir(local, { recursive: true });
    putFile(join(local, "entry.txt"), body + "\n", "utf8");
  }
}

dropOff(excuse);
console.log(`${excuse.length} chars`);
