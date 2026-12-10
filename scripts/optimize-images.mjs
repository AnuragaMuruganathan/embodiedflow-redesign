// Resizes and compresses the original embodiedflow.com assets into public/images.
// Usage: node scripts/optimize-images.mjs <folder-with-originals>
// Originals stay outside the repo; only the small WebP variants are committed.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the original downloads");
const out = path.resolve("public/images");
fs.mkdirSync(out, { recursive: true });

// name in /public/images  ->  [original file, widths to generate, focal position]
const jobs = {
  dance: ["Embodied-Flow-Tara-Judelle-4827.jpg", [640, 1200, 1800]],
  meditate: ["Tara-Judelle-Embodied-Flow-2023-6790.jpg", [640, 1200]],
  shala: ["Tara-Judelle-Embodied-Flow-2023-3425.jpg", [640, 1200]],
  hands: ["Tara-Judelle-Embodied-Flow-2023-6749.jpg", [640, 1200]],
  touch: ["Tara-Judelle-Embodied-Flow-2023-6831.jpg", [640, 1200]],
  // full-height cells: cover-scaled by height, so they need a 1600 tier
  floor: ["Tara-Judelle-Embodied-Flow-2023-7096.jpg", [640, 1200, 1600]],
  seated: ["Tara-Judelle-Embodied-Flow-2023-3381.jpg", [640, 1200, 1600]],
  movement: ["tara-judelle-yoga-barn-oct-2025-7799.jpg", [640, 1200]],
  stillness: ["tara-judelle-yoga-barn-oct-2025-7695-2.jpg", [640, 1200, 1600]],
  arm: ["Tara-Judelle-Embodied-Flow-2023-7058.jpg", [640, 1200, 1600]],
  circle: ["Embodied-Flow-Tara-Judelle-4433.jpg", [640, 1200, 1600]],
  pair: ["Tara-Judelle-Embodied-Flow-2023-3498.jpg", [640, 1200, 1600]],
  london: ["Tara-Judelle-Embodied-Flow-2022-4894.jpg", [640, 1200, 1600]],
  release: ["Embodied-Flow-Tara-Judelle-4692.jpg", [640, 1200, 1600]],
  // practice tab thumbnails, each different from the stage photo
  belly: ["Embodied-Flow-Tara-Judelle-4301.jpg", [480, 800]],
  satsang: ["Tara-Judelle-Embodied-Flow-2023-3527.jpg", [480, 800]],
  rising: ["tara-judelle-yoga-barn-oct-2025-7828.jpg", [480, 800]],
  tara: ["tara-judelle-embodied-flow-2022-4791-e1764871964854.jpg", [640, 1200]],
  rebecca: ["rebecca-brady-kasdan.webp", [480, 800]],
  anja: ["anja-bergh.webp", [480, 800]],
  ubud: ["tara-judelle-yoga-barn-oct-2025-7532.jpg", [640, 1200]],
  community: ["Embodied-Flow-Tara-Judelle-4939.jpg", [640, 1200, 1600]],
};

sharp.cache(false);
let total = 0;
const manifest = {};
for (const [name, [file, widths]] of Object.entries(jobs)) {
  const input = path.join(src, file);
  const meta = await sharp(input, { limitInputPixels: false }).metadata();
  manifest[name] = { w: meta.width, h: meta.height, widths: [] };
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const dest = path.join(out, `${name}-${width}.webp`);
    await sharp(input, { limitInputPixels: false })
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width > 1000 ? 68 : 72, effort: 6 })
      .toFile(dest);
    const size = fs.statSync(dest).size;
    total += size;
    manifest[name].widths.push(width);
    console.log(`${name}-${width}.webp  ${(size / 1024).toFixed(0)} KB`);
  }
}
fs.writeFileSync(path.resolve("src/lib/images.json"), JSON.stringify(manifest, null, 2));
console.log(`total ${(total / 1024 / 1024).toFixed(2)} MB`);
