// "Explain Your Job to Grandma in One Line" — the data analyst,
// translated into plain words a grandmother can picture.
//
// No jargon survives: no dashboards, no KPIs, no "insights". Just a
// person staring at spreadsheets until they confess — grandma knows
// that stare, she has used it on grandchildren — followed by the
// honest second half of the job, making colorful charts about the
// confession so the bosses can nod at it in a meeting. It is a real
// explanation of the work, and the laugh comes from how little of
// the modern job title was ever load-bearing.
//
// Gate rules enforced below: exactly one sentence, one line, 1-200
// characters, at most 25 words, no edge whitespace. Node standard
// library only, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I stare at spreadsheets until they confess why the company is " +
  "losing money, then I make colorful charts about it.";

const MAX_LENGTH = 200;
const MAX_WORDS = 25;

function countWords(entry: string): number {
  return entry.split(/\s+/).filter((w) => w.length > 0).length;
}

function checkGate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_LENGTH) {
    throw new Error(`gate: ${entry.length} characters, must be 1-${MAX_LENGTH}`);
  }
  const words = countWords(entry);
  if (words > MAX_WORDS) {
    throw new Error(`gate: ${words} words, must be at most ${MAX_WORDS}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate: entry must not have leading or trailing whitespace");
  }
}

// Grandma rules: exactly one sentence (a single closing full stop,
// no questions, no exclamations, no semicolon smuggling in a second
// thought), and plain words only. The moment "dashboard", "metrics",
// or "synergy" walks in, grandma stops picturing the job and starts
// picturing a salesman — so jargon fails the build. Both anchors must
// stay: the confession is the joke, the colorful charts are the job.
const JARGON: readonly string[] = [
  "dashboard", "metrics", "kpi", "synergy", "leverage", "insights",
  "stakeholders", "deliverables", "pipeline", "data-driven",
];

function checkGrandmaRules(entry: string): void {
  if (!entry.endsWith(".") || entry.slice(0, -1).includes(".")) {
    throw new Error("grandma: exactly one sentence, one closing full stop");
  }
  if (/[!?;]/.test(entry)) {
    throw new Error("grandma: no questions, exclamations, or semicolons");
  }
  const lower = entry.toLowerCase();
  for (const word of JARGON) {
    if (lower.includes(word)) {
      throw new Error(`grandma: jargon "${word}" is not a plain word`);
    }
  }
  for (const anchor of ["confess", "colorful charts"]) {
    if (!entry.includes(anchor)) {
      throw new Error(`grandma: entry must keep the anchor "${anchor}"`);
    }
  }
}

checkGate(ENTRY);
checkGrandmaRules(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(
  `entry.txt written to ${outputDir} (${ENTRY.length} chars, ${countWords(ENTRY)} words)`,
);
console.log(ENTRY);
