// Your Pillow Texts You at Midnight
//
// One short funny line, sent by the thing you sleep on.
//
// The joke is built from three layers that only a pillow can claim:
//   1. "support system" — the therapist means people; the pillow
//      literally supports the sleeper's head every single night.
//   2. "lie there" — the pillow is lying flat under that head, and
//      it also has to stay silent while the sleeper says they have
//      nobody. It cannot correct the record out loud.
//   3. "drooled on it" — the specific, undignified evidence that
//      this support system exists and is being used nightly.
//
// The twist is saved for the final beat: the sentence starts as a
// therapy recap and only reveals, at the end, who is texting.
// "today" pins the insult to a fresh memory, and "just lie there"
// gives the pillow its deadpan, long-suffering midnight voice —
// it waited all evening to send this, and it kept it short.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your therapist asked today if you have a support system, and I had to just lie there while you drooled on it.";

// The gate: UTF-8 text of 1 to 140 characters, not only whitespace,
// and the brief asks for the line to finish with a period.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}
if (!line.endsWith(".")) {
  throw new Error("entry must end with a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
