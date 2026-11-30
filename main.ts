import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest excuse a human gives for missing a deadline,
// at most 120 characters. The oldest excuse in school, grown up and
// employed: the dog who ate homework now works in quality assurance,
// and the last word lands the promotion.
const childhood = "My dog ate my homework, grew up, got a job in QA,";
const career = "and now he eats my deadlines professionally.";
const line = `${childhood} ${career}`;

// Gate self-check: this contest's sealed scorer only judges UTF-8
// text of 1 to 120 characters on a single line, never blank.
if (line.length < 1 || line.length > 120 || line.includes("\n") || !line.trim()) {
  throw new Error(`excuse out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
