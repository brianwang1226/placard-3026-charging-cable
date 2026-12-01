// Placard from 3026: Explain a 2026 Household Object to Future Archaeologists
// — make.fun entry. One sentence of museum copy, dry curatorial voice:
// object, date, material, stated purpose, then the real habit.
// Deterministic, stdlib only, no network, no reads outside this file.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry itself. Beat 1 (setup): a charging cable, dated and
// measured like a real wall label — braided nylon, 1 metre, meant to
// power a telephone. Beat 2 (reversal): in practice it carried one
// flatmate's charger to another flatmate's room, for good — the
// object's true 2026 habit was migration, not power. Kicker (6 words):
// "Found behind a sofa, still warm." — no explanation, just the
// recovery note a curator would actually write. Countable: 1 metre,
// one flatmate. No winking, no joke about the joke.
const ENTRY = `Charging cable, 2026. Braided nylon, 1 metre. Meant to power a telephone; instead it carried one flatmate's charger to another flatmate's room, for good. Found behind a sofa, still warm.`;

// Kit gate (competition.yaml): UTF-8 text, 1-280 characters, not only
// whitespace. Anything outside the gate fails here, loudly, before a
// single byte is written. No trailing newline is appended.
// 186 chars = 66.4% of the 280 gate: museum labels run long because
// every word is a new beat (object + material + habit + recovery note),
// per winner-study round 3 (long is fine when every word is a new beat).
// Authored 2026-12-01 23:40 CST in a fresh session after the 22:00 CST
// opening; premise checked against used-premises.md (no charger/cable/
// flatmate/sofa hit) and the live board (no other live placard comp).
const chars = [...ENTRY];
const blank = ENTRY.trim() === "";
if (chars.length < 1 || chars.length > 280 || blank) {
  console.error(
    `entry rejected by local gate: ${chars.length} chars ` +
      `(must be 1-280 chars, non-blank).`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
