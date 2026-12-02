import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one first-person line in the washing machine's voice.
// ATM against the judge brief (voice only a washing machine could have,
// surprise turn, attitude held end to end, laugh lands early, fresh angle):
// the machine is the loyal, unseen worker — it has seen everything, rinsed
// things it cannot unsee, shows up every wash day — and the owner still
// thanks the dryer. The resentment toward the dryer is the fresh angle:
// not the sock thief, not the lost coin, not the spin cycle, but the
// thankless machine watching its rival get the credit.
const entry =
  "I've seen you naked, rinsed things I can't unsee, and shown up every Tuesday — and you still thank the dryer.";

// Gate: the sealed scorer only accepts entry.txt of 1-280 UTF-8 characters,
// not only white space. Refuse to write anything outside the gate rather
// than submit an invalid line. The entry is trimmed first so a stray
// space can never push it over the limit.
const text = entry.trim();
if (text.length < 1 || text.length > 280 || text.trim().length === 0) {
  throw new Error(`entry is ${text.length} characters, outside the 1-280 gate`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
