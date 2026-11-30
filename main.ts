import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const recipe = `1 kg High-Protein Donuts — makes 12 ring donuts

Ingredients: 1000 g high-protein flour, 600 ml milk warmed to 40C, 15 g instant yeast, 100 g sugar, 2 eggs (120 g), 100 g melted butter, 12 g salt, 2 L frying oil.

1. Mix: Stir flour, sugar, yeast. Whisk eggs into the 40C milk, pour in, knead 12 min. Add butter and salt, knead 8 min more until smooth.
2. Proof: Cover and rise 90 min at 28C until doubled.
3. Shape: Divide into 12 rings, rest 30 min at 30C.
4. Fry: Heat oil to 175C, fry 2 min per side until deep gold. Drain on a wire rack.

Glaze A: 150 g powdered sugar + 30 ml milk + vanilla; dip cooled donuts.
Glaze B: Melt 100 g dark chocolate + 20 g butter; dip warm donuts.

Tips:
1) Milk must be 38-42C — hotter kills yeast and dough will not rise.
2) Hold oil at 175C: hotter burns, cooler makes greasy donuts.
3) Hydration ~62%: 600 ml milk + 2 eggs = 720 g liquid per kg flour. Never add extra flour — stiff dough makes hard donuts.
`;

const outputDir = process.env.DONUT_OUTPUT_DIR ?? "/output";
const outputPath = resolve(outputDir, "entry.txt");

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, recipe, "utf8");
console.log(`Wrote ${recipe.length} chars to ${outputPath}`);
