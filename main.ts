// "Her Heated Bed Now" — final retest entry. Six years of loyal 6:30
// beeps, undone by one cat; the clock narrates its own demotion.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const morningReport: string =
  "For 6 years I beeped at 6:30 sharp; today your 14-pound cat sat on my face, my red 7 vanished under her belly, her purring replaced my buzz, and I accepted my demotion: I'm her heated bed now.";

// Bounty gate: a single English line, 1-200 characters.
const lineCount = morningReport.split(/\r?\n/).length;
if (lineCount !== 1) throw new Error(`expected 1 line, got ${lineCount}`);
if (morningReport.length < 1 || morningReport.length > 200) {
  throw new Error(`length ${morningReport.length} breaks the 1-200 gate`);
}

const destinations = ["/output/entry.txt", "./output/entry.txt"];
let writtenTo = "";
for (const target of destinations) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, morningReport + "\n", "utf8");
    writtenTo = target;
    break;
  } catch {
    // fall through to the local fallback path
  }
}
if (!writtenTo) throw new Error("could not write entry.txt anywhere");

console.log(morningReport);
console.log(`${morningReport.length} chars -> ${writtenTo}`);
