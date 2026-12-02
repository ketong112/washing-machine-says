import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one first-person line in the washing machine's voice.
// ATM against the judge brief (voice only a washing machine could have,
// surprise turn, attitude held end to end, laugh lands early, fresh angle):
// the machine is the loyal, unseen worker — it literally swallows the filth
// (mud, sweat, worst decisions) while the dryer, which only blows warm air,
// gets the thanks. The resentment toward the dryer is the fresh angle:
// not the sock thief, not the lost coin, not the spin cycle, but the
// thankless machine watching its rival get praised for just being warm.
// Rev 2: payoff sharpened ("the warm one" — the dryer is thanked for the
// easy, pleasant part) and the sacrifice made concrete (what the machine
// actually takes in), with the thank-the-dryer jab moved up front so the
// laugh lands earlier instead of waiting for the final clause.
const entry =
  "You still thank the dryer — the warm one — while I swallow your mud, your sweat, and your worst decisions.";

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
