// Makes fast WebP copies of every photo in public/images at 480 and 800px wide,
// saved as public/images/w/<name>-<width>.webp. Pages pick the smallest one that fits the screen.
// Run after adding new photos:  node scripts/make-webp.js
import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

export const WIDTHS = [480, 800];
const dir = 'public/images';
const out = join(dir, 'w');
mkdirSync(out, { recursive: true });

let before = 0, after = 0;
for (const file of readdirSync(dir)) {
  if (!/\.jpe?g$/i.test(file)) continue;
  const { name } = parse(file);
  const src = join(dir, file);
  before += statSync(src).size;
  for (const w of WIDTHS) {
    const dest = join(out, `${name}-${w}.webp`);
    if (!existsSync(dest) || statSync(dest).mtimeMs < statSync(src).mtimeMs) {
      await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 68, effort: 5 }).toFile(dest);
    }
    if (w === 800) after += statSync(dest).size;
  }
}
console.log(`JPEG total ${(before / 1048576).toFixed(1)} MB -> 800px WebP total ${(after / 1048576).toFixed(1)} MB`);
