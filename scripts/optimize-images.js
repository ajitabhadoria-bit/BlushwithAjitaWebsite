// One-time / repeatable: shrink photos in public/images to web size (max 1600px, JPEG q78).
// Originals are kept in images-original/ (not deployed). Run: node scripts/optimize-images.js
import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync, copyFileSync, unlinkSync, statSync } from 'node:fs';
import { join, parse } from 'node:path';

const dir = 'public/images';
const backup = 'images-original';
mkdirSync(backup, { recursive: true });

for (const file of readdirSync(dir)) {
  const src = join(dir, file);
  const { name, ext } = parse(file);
  if (!/\.(jpe?g|png)$/i.test(ext)) continue;
  const orig = join(backup, file);
  if (!existsSync(orig)) copyFileSync(src, orig);
  const meta = await sharp(orig, { failOn: 'none' }).metadata();
  const out = join(dir, `${name}.jpg`);
  const buf = await sharp(orig, { failOn: 'none' })
    .rotate()
    .resize({ width: 1600, height: 2000, fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toBuffer();
  if (file !== `${name}.jpg`) unlinkSync(src);
  await sharp(buf).toFile(out);
  console.log(`${file} ${meta.width}x${meta.height} ${(statSync(orig).size / 1024) | 0}KB -> ${name}.jpg ${(buf.length / 1024) | 0}KB`);
}
