// Checks that the Data Pixel Arc renderer files are still byte-exact copies of the verified
// ThreeUI source (revision fa86582fc870). Run with: pnpm verify:shaders
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const expected = {
  "src/shaders/data-pixel-arc/DataPixelArcCanvas.tsx": "2e25156d43dfd1bf0fb47384f75df240cd0c4038deae75a8dacae7c213269c5b",
  "src/shaders/data-pixel-arc/dataPixelArcRenderer.ts": "65bdfb98424996d935923f39f163e1667f0bc2b8faa458d900f4450beabba0eb",
};

let failed = false;
for (const [file, hash] of Object.entries(expected)) {
  const actual = createHash("sha256").update(readFileSync(file)).digest("hex");
  const ok = actual === hash;
  if (!ok) failed = true;
  console.log(`${ok ? "ok  " : "FAIL"} ${file}`);
}
process.exit(failed ? 1 : 0);
