// The product catalogue (src/content/catalogue.json, made by `npm run catalogue`). Server only: pages pass
// on just what the visitor may see, so members-only pieces never reach a guest's browser.
import data from '@/content/catalogue.json';
import type { Piece, Teaser } from '@/components/catalogue/types';

export type Product = {
  slug: string;
  name: string;
  sku: string;
  collection: string;
  /** False for variations: they are reached from their sibling, not from the collection. */
  listed: boolean;
  /** Slugs of all finishes of this piece, itself included. */
  variations: string[];
  categories: string[];
  description: string;
  dimensions: string[];
  technique: string[];
  materials: string[];
  customization: string[];
  /** May be seen without the members code. */
  open: boolean;
  /** [width, height, n] of each photo: /catalogue/<slug>/<n>.webp, with -1920 and -960 copies. Repeats are left out. */
  images: number[][];
  blur?: string;
};

const PRODUCTS = data as Product[];

export const findProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

/** Product codes are compared without spaces and without regard to case: "hcco 05d25-1" finds HCCO05D25-1. */
const code = (s: string) => s.replace(/\s+/g, '').toUpperCase();
export const findByCode = (sku: string) => {
  const wanted = code(sku);
  return wanted ? PRODUCTS.find((p) => code(p.sku) === wanted) : undefined;
};

export const toPiece =(p: Product): Piece => ({ slug: p.slug, name: p.name, description: p.description, categories: p.categories, photo: p.images.length > 0 });

export const collectionPieces = (collection: string, member: boolean) => visible(PRODUCTS.filter((p) => p.listed && p.collection === collection), member);

/** Pieces that carry any of these category names. */
export const inCategories = (names: string[]) => PRODUCTS.filter((p) => p.listed && p.categories.some((c) => names.includes(c)));
export const categoryPieces = (names: string[], member: boolean) => visible(inCategories(names), member);

function visible(all: Product[], member: boolean) {
  const seen = all.filter((p) => member || p.open);
  const hidden = all.filter((p) => !member && !p.open);
  const teasers: Teaser[] = hidden.map((p) => ({ blur: p.blur, categories: p.categories }));
  return { pieces: seen.map(toPiece), teasers, categories: [...new Set(all.flatMap((p) => p.categories))].sort() };
}
