import type { Metadata } from 'next';
import CardCatalogue from '@/components/catalogue/CardCatalogue';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { ROUTES } from '@/content/marquis';
import { findProduct } from '@/lib/catalogue';
import { CATEGORY_TREE, categorySize, coverUrl } from '@/lib/categories';

export const metadata: Metadata = pageMeta(
  'Categories',
  'Signature luxury furniture by Marquis Manor — chairs, tables, bars, beds, consoles, sofas and tall units, designed and manufactured in-house and made to order.',
);

// Categories: the categories of themarquismanor.com, each shown by one of its pieces (lib/categories.ts).
export default function FurniturePage() {
  const cards = CATEGORY_TREE.filter((c) => c.cover).map((c) => {
    const lead = findProduct(c.cover!)!;
    return {
      id: c.slug,
      name: c.name,
      mood: `${categorySize(c)} pieces`,
      short: c.kinds.filter(categorySize).map((k) => k.name).join(' · ') || lead.name,
      story: lead.description,
      cover: coverUrl(c),
      alt: lead.name,
      href: `${ROUTES.furniture}/${c.slug}`,
      label: `${c.name}, ${categorySize(c)} pieces`,
    };
  });
  return (
    <main className="page mm-cat-page">
      <CardCatalogue id="all-categories" title={['The Marquis', 'Manor', 'Categories']} count="Seven categories" noun="categories" cards={cards} other={{ text: 'View collections', href: ROUTES.collections }} />
      <MainFooter home id="objects" scope="data-v-e734a846" />
    </main>
  );
}
