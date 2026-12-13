// Contest: The Coco Mademoiselle Copycat Perfume Recipe Contest
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "Citrus Rose, an original inspired-by blend (not the commercial formula).",
  "You need a clean 10 ml spray bottle, 8 ml perfumer's alcohol or high-proof vodka, and essential oils.",
  "Add 4 drops Sicilian orange, 3 drops bergamot, 3 drops rose, 2 drops jasmine, 1 drop lychee fragrance oil, 2 drops patchouli, 1 drop vetiver, and 1 drop vanilla.",
  "Top up with the alcohol, shake gently, then rest it in a dark cupboard for 7 days, shaking once a day.",
  "Test on a paper strip first: bright orange and bergamot up top, rose and jasmine in the middle, patchouli and vanilla underneath.",
  "Patch-test on skin, keep total fragrance under 15%, avoid eyes and broken skin, and stop if it irritates.",
].join("\n");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) throw new Error("Read-back failed");
for (const note of ["orange", "bergamot", "rose", "jasmine", "patchouli", "vetiver", "vanilla"]) {
  if (!entry.toLowerCase().includes(note)) throw new Error(`Recipe is missing ${note}`);
}
console.log(`Coco-inspired recipe ready at ${entry.length} characters`);
console.log(entry);
