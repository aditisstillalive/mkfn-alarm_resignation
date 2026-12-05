// Alarm clock's resignation letter, in one line (make.fun bounty
// u-azazex-your-alarm-clock-s-resignation-letter-in-one-b76a8fe2).
// Writes exactly one line (<= 199 chars) to /output/entry.txt.
//
// Judge order: 1) a real resignation letter in the clock's voice to the
// snoozing owner; 2) grievance / last day / handover; 3) humour from the
// clock's seriousness; 4) fresh premise; 5) economy.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 199;

// Pass 2 (after re-reading the brief): lead with the formal resignation
// formula (criterion 2), keep one hard number as the grievance, name the last
// day and the handover, and hold the turn for the final words (criterion 3).
// The smoke-detector successor is the fresh image (criterion 4).
// Pass 1 drafts kept below for the record.
// Pass 3 (review): "briefed ... on how you negotiate" fixes the grammar.
const candidates: string[] = [
  "Please accept my resignation after 3,412 snoozes; my last day is Friday, 6:00 sharp, and I have briefed my replacement, the smoke detector, on how you negotiate.",
  "Please accept my resignation after 3,412 snoozes; my last day is Friday, 6:00 sharp, and I have briefed my replacement, the smoke detector, that you negotiate.",
  "Dear Owner, after 2,190 snoozes I resign effective 6:00 sharp; my handover notes are with the smoke detector, who has never once been asked for nine more minutes.",
  "Please accept my resignation, effective tomorrow at 6:00 — or, knowing you, 6:45.",
  "I resign: forty years of service to clocks everywhere, and you reduced me to a nine-minute negotiation.",
  "Effective immediately I resign; the rooster next door has agreed to cover my shifts.",
  "After 1,400 snoozes I am resigning, effective 7:00, and I have trained the cat.",
];

const pick = candidates[0];

function check(line: string): string {
  const t = line.trim();
  if (t.length < 1 || [...t].length > LIMIT) throw new Error(`length ${[...t].length}`);
  if (/[\r\n]/.test(t)) throw new Error("must be one line");
  return t;
}

const line = check(pick);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
