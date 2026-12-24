import type { Metadata } from 'next';
import CollectionsCatalogue from '@/components/collections/CollectionsCatalogue';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'Collections',
  'Explore the Marquis Manor collections — Accessories, Angel, Astronomica, Bagicha, Circus, House of Cards, Jungle Book, Marquis Sustainable, Metamorphosis, Misr and Ocean — bespoke luxury furniture designed and crafted in-house.',
);

// Collections: a catalogue of cards on black. Copy: COLLECTIONS and PRODUCTS in content/marquis.ts.
// Styles: "Collections catalogue" at the end of app.css.
export default function CollectionsPage() {
  return (
    <main className="page mm-cat-page">
      <CollectionsCatalogue />
      <MainFooter home id="places" scope="data-v-e3595c40" />
    </main>
  );
}
