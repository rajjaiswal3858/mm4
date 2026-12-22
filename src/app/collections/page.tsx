import type { Metadata } from 'next';
import CollectionChapters from '@/components/collections/CollectionChapters';
import CollectionsIndex from '@/components/collections/CollectionsIndex';
import CollectionsMore from '@/components/collections/CollectionsMore';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Collections',
  'Explore the Marquis Manor collections — Accessories, Angel, Astronomica, Bagicha, Circus, House of Cards, Jungle Book, Marquis Sustainable, Metamorphosis, Misr and Ocean — bespoke luxury furniture designed and crafted in-house.',
);

// Collections: an index, one section per collection, then an invitation to visit. Copy: COLLECTIONS and
// PRODUCTS in content/marquis.ts. Styles: "Collections" at the end of app.css.
export default function CollectionsPage() {
  return (
    <main className="page mm-collections">
      <CollectionsIndex />
      <CollectionChapters />
      <CollectionsMore />
      <MainFooter home id="places" scope="data-v-e3595c40" />
    </main>
  );
}
