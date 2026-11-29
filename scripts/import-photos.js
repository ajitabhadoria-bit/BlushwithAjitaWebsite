// One-off import of new photos into public/images at web size, with descriptive (SEO) names.
// Usage: node scripts/import-photos.js <pastedDir> <downloadsDir>
import sharp from 'sharp';

const [pasted, dl] = process.argv.slice(2);
const MAP = {
  [`${pasted}/1.jpg`]: 'bride-maroon-1',
  [`${pasted}/2.jpg`]: 'bride-maroon-2',
  [`${pasted}/3.jpg`]: 'bride-maroon-full',
  [`${pasted}/4.jpg`]: 'bride-maroon-3',
  [`${pasted}/5.jpg`]: 'bride-maroon-seated',
  [`${pasted}/6.jpg`]: 'reception-lilac-1',
  [`${pasted}/7.jpg`]: 'reception-lilac-full',
  [`${pasted}/8.jpg`]: 'bride-rust-full',
  [`${pasted}/9.jpg`]: 'bride-rust-2',
  [`${pasted}/10.jpg`]: 'bride-pink-1',
  [`${pasted}/11.jpg`]: 'bride-pink-seated',
  [`${pasted}/12.jpg`]: 'bride-rani-closeup',
  [`${pasted}/13.jpg`]: 'bride-red-velvet-1',
  [`${pasted}/14.jpg`]: 'bride-red-velvet-2',
  [`${pasted}/15.jpg`]: 'bride-red-velvet-3',
  [`${pasted}/20.jpg`]: 'makeup-artist-at-work',
  [`${dl}/IMG_3652.CR2`]: 'bride-red-1',
  [`${dl}/IMG_3654.CR2`]: 'bride-red-2',
  [`${dl}/IMG_3658.CR2`]: 'bride-red-3',
  [`${dl}/IMG_3659.CR2`]: 'bride-red-closeup',
  [`${dl}/IMG_3661.CR2`]: 'bride-red-4',
  [`${dl}/IMG_3664.CR2`]: 'bride-red-5',
};

for (const [src, name] of Object.entries(MAP)) {
  const info = await sharp(src, { failOn: 'none' })
    .rotate()
    .resize({ width: 1400, height: 2000, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 78, mozjpeg: true, progressive: true })
    .toFile(`public/images/${name}.jpg`);
  console.log(name, `${info.width}x${info.height}`, `${(info.size / 1024) | 0}KB`);
}
