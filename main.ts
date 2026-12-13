// Your Wallet's One-Line Yelp Review of Your Spending — entry.
//
// The brief: one line of English, at most 199 characters, a
// Yelp-style review in which a tired wallet rates its owner,
// with star-rating energy and specifics only a wallet would
// know. The judge weighs the wallet-review frame with at
// least one specific impulse buy or forgotten subscription
// first, then how hard the joke lands, the wallet's tired
// first-person voice, specificity, and a fresh warm angle.
//
// Angles considered and dropped:
// - "I used to hold money, now I hold receipts": neat, but it
//   is the stock empty-wallet line the brief warns against.
// - A round-up savings complaint: specific, yet it needs the
//   reader to know the feature before the joke can land.
// - Five stars for the owner's generosity to strangers: warm,
//   but it lets the owner off and loses the Yelp sting.
//
// The kept line opens on the one-star verdict, then gives the
// wallet's evidence with amounts: a $24 burrito blanket bought
// at 2 a.m. and an $11.99 meditation app unopened since March,
// so the wallet was present for both the impulse and the
// neglect. The close turns the owner's own gesture back on
// him: he pats the empty wallet as if it spent the money,
// which is the fond, put-upon accusation the brief asks for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One star: he bought a $24 burrito blanket at 2 a.m., still " +
  "pays $11.99 for a meditation app unopened since March, then " +
  "pats me empty like I spent it.";

// Gate: UTF-8 text, 1 to 199 characters, not only white space,
// exactly one line.
const chars = [...line].length;
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} chars, gate is 1-199`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// Every required beat must survive any future edit: the star
// rating, the impulse buy with its hour and price, the
// forgotten subscription, and the wallet's closing accusation.
for (const beat of [
  "One star",
  "$24 burrito blanket at 2 a.m.",
  "$11.99 for a meditation app unopened since March",
  "pats me empty like I spent it",
]) {
  if (!line.includes(beat)) {
    throw new Error(`entry line lost its beat: ${beat}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
// Report the headroom as well as the counts: the line sits
// well under the gate on purpose, because a Yelp review that
// rambles to fill its budget stops sounding like a review.
console.log(
  `${chars} characters, ${Buffer.byteLength(line, "utf8")} bytes, ` +
    `${199 - chars} under the gate`,
);
