// Converts raw 1440x900 site captures into 16:9 WebP files in public/projects.
// Usage: node scripts/optimize-images.mjs <captureDir> [<captureDir> ...]
// Later directories win when the same slug appears twice.
import sharp from "sharp";
import { readdirSync, mkdirSync } from "node:fs";
import { join, basename, extname, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "projects");
mkdirSync(out, { recursive: true });

const sources = new Map();
for (const dir of process.argv.slice(2)) {
  for (const f of readdirSync(dir)) {
    if (extname(f) === ".png") sources.set(basename(f, ".png"), join(dir, f));
  }
}

for (const [slug, src] of sources) {
  // Top 1440x810 keeps the hero and drops bottom-docked cookie bars.
  const info = await sharp(src)
    .extract({ left: 0, top: 0, width: 1440, height: 810 })
    .webp({ quality: 80, effort: 6 })
    .toFile(join(out, `${slug}.webp`));
  console.log(`${slug}.webp ${Math.round(info.size / 1024)} KB`);
}
console.log(`${sources.size} images written to public/projects`);
