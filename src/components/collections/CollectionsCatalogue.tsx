// Collections › the catalogue: one card per collection. A click opens it (app/collections/[slug]).
import { COLLECTIONS, ROUTES } from '@/content/marquis';
import CardCatalogue from '../catalogue/CardCatalogue';
import { slug } from './slug';

const CARDS = COLLECTIONS.map((c) => ({
  id: slug(c.name),
  name: c.name,
  mood: c.mood,
  short: c.short,
  story: c.description,
  // Cut-outs of the cover photos of themarquismanor.com/collections.
  cover: `/catalogue/covers/${slug(c.name)}.webp`,
  alt: `Furniture from the ${c.name} collection`,
  href: `${ROUTES.collections}/${slug(c.name)}`,
  label: `${c.name} collection`,
}));

export default function CollectionsCatalogue() {
  return <CardCatalogue id="all-collections" title={['The Marquis', 'Manor', 'Collections']} count="Eleven collections" noun="collections" cards={CARDS} other={{ text: 'View categories', href: ROUTES.furniture }} />;
}
