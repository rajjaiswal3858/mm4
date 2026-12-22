// Re-encodes the heavy site images at the SAME pixel dimensions (visually lossless, quality 90).
//
//   npm run images      (run again after adding or replacing an image)
//
// • Looks only at images under public/images that src/ refers to.
// • JPEG/PNG and lossless WebP over 150 KB become lossy WebP; lossy WebP is left alone (no generation loss).
// • Files in KEEP_NAME stay JPEG because generated stylesheets refer to them.
// • Originals are moved to image-originals/ (not served). References in src/ are updated.
// • Makes screen-sized copies of very large images in public/images/sized/. The lazy loader picks the smallest
//   one that still covers the screen's real pixels: decoding a 42-megapixel photo while scrolling takes ~1 s.
// • Writes src/content/imageSizes.json, which lets the lazy loader reserve space without downloading.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const backup = path.join(root, 'image-originals');
const MIN_BYTES = 150 * 1024;
const KEEP_NAME = new Set(['/images/home/w-bg.jpg']);
const JOBS = 3;
const WIDTHS = [960, 1920, 2880, 4096];
const sizedDir = path.join(pub, 'images', 'sized');
sharp.concurrency(3);
sharp.cache(false); // cached files stay open on Windows and then cannot be moved

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const sources = walk(path.join(root, 'src')).filter((f) => /\.(tsx?|css)$/.test(f));
const text = sources.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const isLosslessWebp = (f) => {
  const b = fs.readFileSync(f);
  for (let o = 12; o + 8 <= b.length; ) {
    const id = b.toString('latin1', o, o + 4);
    if (id === 'VP8L') return true;
    if (id === 'VP8 ') return false;
    const n = b.readUInt32LE(o + 4);
    o += 8 + n + (n & 1);
  }
  return false;
};
// A url as written in src: absolute, or after the `${IMG}` / images/marquis prefix.
const refs = (url) => [url, url.replace('/images/marquis/', '${IMG}/'), url.replace('/images/marquis/expertise/', '${IMG}/')];

const todo = walk(path.join(pub, 'images')).filter((f) => {
  if (f.startsWith(sizedDir)) return false;
  if (!/\.(jpe?g|png|webp)$/i.test(f) || fs.statSync(f).size < MIN_BYTES) return false;
  const url = '/' + path.relative(pub, f).replaceAll('\\', '/');
  if (!refs(url).some((r) => text.includes(r))) return false;
  if (KEEP_NAME.has(url) && fs.existsSync(path.join(backup, path.relative(pub, f)))) return false; // done earlier
  return !/\.webp$/i.test(f) || isLosslessWebp(f);
});

let before = 0;
let after = 0;
const one = async (f) => {
  const rel = path.relative(pub, f);
  const url = '/' + rel.replaceAll('\\', '/');
  const keepName = KEEP_NAME.has(url);
  let out = keepName ? f : f.replace(/\.\w+$/, '.webp');
  if (!keepName && out !== f && fs.existsSync(out)) out = f.replace(/\.\w+$/, '-hq.webp'); // another image owns that name
  const tmp = `${out}.tmp`;
  const input = fs.readFileSync(f);
  const src = sharp(input).keepIccProfile();
  await (keepName ? src.jpeg({ quality: 90, mozjpeg: true, chromaSubsampling: '4:4:4' }) : src.webp({ quality: 90, alphaQuality: 100, effort: 4, smartSubsample: true })).toFile(tmp);
  const [a, b] = await Promise.all([sharp(input).metadata(), sharp(fs.readFileSync(tmp)).metadata()]);
  const [sa, sb] = [fs.statSync(f).size, fs.statSync(tmp).size];
  if (a.width !== b.width || a.height !== b.height || a.hasAlpha !== b.hasAlpha) throw new Error(`mismatch: ${rel}`);
  if (sb > sa * 0.85) { fs.rmSync(tmp); console.log(`skip ${url} (already compact)`); return; }
  const saved = path.join(backup, rel);
  if (fs.existsSync(saved)) throw new Error(`backup already exists: ${saved}`);
  fs.mkdirSync(path.dirname(saved), { recursive: true });
  fs.renameSync(f, saved);
  fs.renameSync(tmp, out);
  before += sa;
  after += sb;
  console.log(`${url}  ${a.width}x${a.height}  ${(sa / 1024) | 0}K -> ${(sb / 1024) | 0}K`);
};
await Promise.all(Array.from({ length: JOBS }, async () => { while (todo.length) await one(todo.shift()); }));

// Renames come from the backup folder, so an interrupted run can simply be started again.
const toUrl = (base, f) => '/' + path.relative(base, f).replaceAll('\\', '/');
const renames = (fs.existsSync(backup) ? walk(backup) : []).filter((f) => /\.(jpe?g|png)$/i.test(f) && !KEEP_NAME.has(toUrl(backup, f))).map((f) => {
  const url = toUrl(backup, f);
  const [hq, plain] = ['-hq.webp', '.webp'].map((s) => url.replace(/\.\w+$/, s));
  return [url, fs.existsSync(path.join(pub, hq)) ? hq : plain];
});
for (const f of sources) {
  const old = fs.readFileSync(f, 'utf8');
  let now = old;
  for (const [a, b] of renames) refs(a).forEach((r, i) => { now = now.replaceAll(r, refs(b)[i]); });
  if (now !== old) { fs.writeFileSync(f, now); console.log('updated', path.relative(root, f)); }
}
// Pixel sizes for the lazy loader (src/lib/nearLazy.ts).
const sizes = {};
for (const f of walk(path.join(pub, 'images')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort()) {
  if (f.startsWith(sizedDir)) continue;
  const m = await sharp(fs.readFileSync(f)).metadata();
  sizes[toUrl(pub, f)] = [m.width, m.height];
}

// Screen-sized copies, made from the untouched original when there is one.
const srcText = sources.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
const resize = [];
for (const [url, size] of Object.entries(sizes)) {
  if (size[0] < 2000 || !refs(url).some((r) => srcText.includes(r))) continue;
  const widths = WIDTHS.filter((w) => w < size[0] * 0.8);
  size.push(...widths);
  const file = path.join(pub, url);
  const stem = path.join(backup, url).replace(/(-hq)?\.\w+$/, '');
  const original = ['.jpg', '.png', '.webp'].map((x) => stem + x).find((x) => fs.existsSync(x)) ?? file;
  for (const w of widths) {
    const out = path.join(sizedDir, String(w), path.relative('/images', url)).replace(/\.\w+$/, '.webp');
    if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(file).mtimeMs) resize.push({ original, out, w });
  }
}
await Promise.all(Array.from({ length: JOBS }, async () => {
  for (let r; (r = resize.shift()); ) {
    fs.mkdirSync(path.dirname(r.out), { recursive: true });
    await sharp(fs.readFileSync(r.original)).keepIccProfile().resize({ width: r.w, kernel: 'lanczos3' })
      .webp({ quality: 92, alphaQuality: 100, effort: 4, smartSubsample: true }).toFile(r.out);
  }
}));
fs.writeFileSync(path.join(root, 'src/content/imageSizes.json'), `{\n${Object.entries(sizes).map(([k, v]) => `  ${JSON.stringify(k)}: [${v}]`).join(',\n')}\n}\n`);
console.log(`total ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
