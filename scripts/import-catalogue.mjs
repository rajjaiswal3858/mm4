// Copies the public catalogue of themarquismanor.com into this site:
//   src/content/catalogue.json   every product that belongs to a collection, and its variations
//   public/catalogue/<product>/  its photos: N.webp (full original), N-1920.webp and N-960.webp
//
//   npm run catalogue      (run again after products change on the live site; photos already here are kept)
//
// `open` marks the pieces a guest may see. The list is read from the live collection pages (`allowedSlugs`).
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://themarquismanor.com';
const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'public', 'catalogue');
const JOBS = 6;
sharp.concurrency(1);

const get = async (url, tries = 3) => {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(60000) });
      if (r.ok || r.status === 404) return r;
      throw new Error(`${r.status} ${url}`);
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise((r) => setTimeout(r, 1500 * i));
    }
  }
};

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#038': '&' };
const decode = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => ENT[e] ?? (/^#x/i.test(e) ? String.fromCodePoint(parseInt(e.slice(2), 16)) : e[0] === '#' ? String.fromCodePoint(+e.slice(1)) : m));
const lines = (html) => decode(html.replace(/<br\s*\/?>|<\/(p|li|div|h\d)>/gi, '\n').replace(/<[^>]+>/g, '')).split('\n').map((l) => l.replace(/[\s\u00a0]+/g, ' ').trim()).filter(Boolean);
const HEADS = { DIMENSIONS: 'dimensions', TECHNIQUE: 'technique', 'MATERIAL & FINISHES': 'materials', CUSTOMIZATION: 'customization', VARIATIONS: '' };
const specs = (html) => {
  const o = Object.fromEntries(Object.values(HEADS).filter(Boolean).map((k) => [k, []]));
  let at = null;
  for (const l of lines(html)) {
    const k = HEADS[l.toUpperCase().replace(/:$/, '').trim()];
    if (k !== undefined) at = k;
    else if (at) o[at].push(l);
  }
  return o;
};

const all = [];
for (let page = 1, pages = 1; page <= pages; page++) {
  const r = await get(`${SITE}/wp-json/wc/store/v1/products?per_page=100&page=${page}`);
  pages = Number(r.headers.get('x-wp-totalpages')) || 1;
  all.push(...(await r.json()));
}
const page = await (await get(`${SITE}/product-tag/accessories/`)).text();
const list = page.match(/allowedSlugs\s*=\s*\[([\s\S]*?)\];/);
if (!list) throw new Error('allowedSlugs not found on the live site: the guest list has moved');
const open = new Set([...list[1].matchAll(/'([a-z0-9-]+)'/g)].map((m) => m[1]));

// Variations (other finishes) are links inside the description. They carry no collection of their own.
const bySlug = new Map(all.map((p) => [p.slug, p]));
const redirects = new Map();
const resolve = async (slug) => {
  if (bySlug.has(slug)) return slug;
  if (!redirects.has(slug)) redirects.set(slug, (await get(`${SITE}/product/${slug}/`)).url.match(/\/product\/([^/]+)/)?.[1]);
  const to = redirects.get(slug);
  return bySlug.has(to) ? to : null;
};
const siblings = new Map();
const home = new Map(all.filter((p) => p.tags.length).map((p) => [p.slug, p.tags[0].slug]));
for (const p of all.filter((x) => x.tags.length)) {
  const links = [...p.description.matchAll(/href="[^"]*\/product\/([^"/]+)/g)].map((m) => m[1]);
  const found = [...new Set((await Promise.all(links.map(resolve))).filter(Boolean))];
  if (links.length && !found.length) console.log('no variation found', p.slug, links);
  for (const s of found) {
    if (!home.has(s)) home.set(s, p.tags[0].slug);
    if (found.length > 1 && !siblings.has(s)) siblings.set(s, found);
  }
}

const products = all.filter((p) => home.has(p.slug)).sort((a, b) => a.name.localeCompare(b.name)).map((p) => ({
  slug: p.slug,
  name: decode(p.name),
  sku: p.sku,
  collection: home.get(p.slug),
  listed: p.tags.length > 0,
  variations: siblings.get(p.slug) ?? [],
  categories: p.categories.filter((c) => c.slug !== 'variation').map((c) => decode(c.name)),
  description: lines(p.short_description).join(' '),
  ...specs(p.description),
  open: open.has(p.slug),
  images: [],
  _src: p.images.map((i) => i.src),
}));

const jobs = products.flatMap((p) => p._src.map((src, i) => ({ p, src, i })));
const total = jobs.length;
let done = 0;
await Promise.all(Array.from({ length: JOBS }, async () => {
  for (let j; (j = jobs.shift()); ) {
    const dir = path.join(out, j.p.slug);
    const file = (s = '') => path.join(dir, `${j.i + 1}${s}.webp`);
    fs.mkdirSync(dir, { recursive: true });
    if (!fs.existsSync(file('-960'))) { // written last, so an interrupted photo is fetched again
      // WordPress keeps the untouched upload next to its shrunken "-scaled" copy.
      let r = await get(j.src.replace(/-scaled(\.\w+)$/, '$1'));
      if (!r.ok || !r.headers.get('content-type')?.startsWith('image/')) r = await get(j.src);
      if (!r.ok) { console.log('missing', j.p.slug, j.src); continue; }
      const buf = Buffer.from(await r.arrayBuffer());
      const m = await sharp(buf).metadata();
      if (m.format === 'webp' && m.width <= 5000) fs.writeFileSync(file(), buf);
      else await sharp(buf).rotate().resize({ width: 5000, withoutEnlargement: true }).keepIccProfile().webp({ quality: 92, smartSubsample: true }).toFile(file());
      for (const w of [1920, 960]) await sharp(buf).rotate().resize({ width: w, withoutEnlargement: true, kernel: 'lanczos3' }).keepIccProfile().webp({ quality: 88, effort: 3, smartSubsample: true }).toFile(file(`-${w}`));
    }
    const m = await sharp(file()).metadata();
    j.p.images[j.i] = [m.width, m.height, j.i + 1];
    if (++done % 100 === 0) console.log(`${done}/${total}`);
  }
}));
for (const p of products) {
  // Guests get this 20-pixel smudge in place of a members-only photo.
  if (!p.open && p.images[0]) p.blur = `data:image/webp;base64,${(await sharp(path.join(out, p.slug, '1-960.webp')).resize(20, 20, { fit: 'cover' }).webp({ quality: 40 }).toBuffer()).toString('base64')}`;
  if (p.images.length !== p._src.length || p.images.includes(undefined)) console.log('incomplete', p.slug);
  delete p._src;
}
// The live site repeats some photos, within a product or between finishes. Each is kept once: main photos first.
const WRONG = { 'bangle-dining-white': [3, 4, 5] }; // photos of the Goggle Console, uploaded to the wrong product
const seen = [];
const look = (p, n) => sharp(path.join(out, p.slug, `${n}-960.webp`)).flatten({ background: '#fff' }).resize(48, 48, { fit: 'fill' }).removeAlpha().raw().toBuffer();
const same = (a, b) => a.reduce((s, v, i) => s + Math.abs(v - b[i]), 0) / a.length < 0.6;
for (const main of [true, false]) {
  for (const p of products) {
    const keep = [];
    for (const img of p.images) {
      if ((img[2] === 1) !== main) { keep.push(img); continue; }
      if (WRONG[p.slug]?.includes(img[2])) continue;
      const l = await look(p, img[2]);
      if (!main && seen.some((x) => same(x, l))) { console.log('repeat left out', p.slug, img[2]); continue; }
      seen.push(l);
      keep.push(img);
    }
    p.images = keep;
  }
}
fs.writeFileSync(path.join(root, 'src/content/catalogue.json'), `[\n${products.map((p) => JSON.stringify(p)).join(',\n')}\n]\n`);
console.log(`${products.length} products, ${done}/${total} photos, ${products.filter((p) => p.open).length} open to guests`);
