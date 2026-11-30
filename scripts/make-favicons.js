// Builds favicons + logo from the brand logo image.  Usage: node scripts/make-favicons.js <logo.jpg>
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
const src = process.argv[2];
const crop = { left: 207, top: 125, width: 700, height: 700 }; // square around the "B" mark
const base = sharp(src).extract(crop);
const png = (size) => base.clone().resize(size, size).png({ compressionLevel: 9 }).toBuffer();
const out = 'public';
for (const [name, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512], ['logo.png', 512]]) {
  writeFileSync(`${out}/${name}`, await png(size));
}
// favicon.ico with 16, 32 and 48px PNG images inside.
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map(png));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const e = 6 + i * 16;
  head.writeUInt8(s, e); head.writeUInt8(s, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += imgs[i].length;
});
writeFileSync(`${out}/favicon.ico`, Buffer.concat([head, ...imgs]));
writeFileSync(`${out}/site.webmanifest`, JSON.stringify({
  name: 'BlushWithAjita', short_name: 'BlushWithAjita',
  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  theme_color: '#000000', background_color: '#000000', display: 'standalone',
}, null, 2));
console.log('favicons written');
