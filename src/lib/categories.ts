// The categories of themarquismanor.com/product-category/…, with their kinds. Server only (reads the catalogue).
// `live`: the category's name in content/catalogue.json. A category also holds everything in its kinds.
import { categoryPieces, inCategories } from './catalogue';

export type Category = { name: string; slug: string; live: string; cover?: string; scene?: string; kinds: Category[] };

const kind = (name: string, live = name, scene?: string): Category => ({ name, slug: name.toLowerCase().replace(/ /g, '-'), live, scene, kinds: [] });

/**
 * `cover`: the piece on the category's card, cut out in public/catalogue/covers/category-<slug>.webp.
 * `scene`: the piece that introduces the category's page, seen in a room: images/marquis/scenes/category-<slug>.webp.
 */
export const CATEGORY_TREE: Category[] = [
  { name: 'Chairs', slug: 'chairs', live: 'Chair', cover: 'beluga-chair', scene: 'lumen-curve', kinds: [kind('Accent Chair'), kind('Dining Chair', 'Dinning Chair', 'maru-chair'), kind('Easy Chair'), kind('High Back Chair', undefined, 'moon-high-back-chair'), kind('Sofa Chair', undefined, 'sumo-sofa')] },
  { name: 'Table', slug: 'table', live: 'Table', cover: 'hour-glass-dinning-table', scene: 'penguin-center-table', kinds: [kind('Center Table', undefined, 'shell-center-table'), kind('Side Table'), kind('Executive Table'), kind('Dining Table', 'Dinning Table'), kind('Workstation')] },
  { name: 'Bar', slug: 'bar', live: 'Bar', cover: 'botanica-bar', scene: 'cascade-bar', kinds: [] },
  { name: 'Bed', slug: 'bed', live: 'Bed', cover: 'wing-bed', scene: 'medusa-bed', kinds: [] },
  { name: 'Console', slug: 'console', live: 'Console', cover: 'wave-console', scene: 'ripple-console', kinds: [kind('Center Console'), kind('Storage Console')] },
  { name: 'Sofa', slug: 'sofa', live: 'Sofa', cover: 'molecule-sofa', scene: 'crocodile-sofa', kinds: [kind('Lounger Sofa', undefined, 'rose-lounger')] },
  { name: 'Tall Unit', slug: 'tall-unit', live: 'Tall Unit', cover: 'zenith-bookshelf', kinds: [kind('Screen'), kind('Storage Unit')] },
  kind('Bar Stool'),
  kind('Unit'),
];

export const findCategory = (slug: string) => {
  for (const top of CATEGORY_TREE) {
    if (top.slug === slug) return { category: top, top };
    const category = top.kinds.find((k) => k.slug === slug);
    if (category) return { category, top };
  }
};

const names = (c: Category) => [c.live, ...c.kinds.map((k) => k.live)];
export const categorySize = (c: Category) => inCategories(names(c)).length;
export const piecesOf = (c: Category, member: boolean) => categoryPieces(names(c), member);

export const coverUrl = (c: Category) => `/catalogue/covers/category-${c.slug}.webp?v=${c.cover}`;

/** Page of a category as it is named in the catalogue. */
export const categoryLink = (live: string) => {
  const c = CATEGORY_TREE.flatMap((t) => [t, ...t.kinds]).find((x) => x.live === live);
  return c && `/furniture/${c.slug}`;
};
