import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/app/TLink';
import CollectionOnward from '@/components/catalogue/CollectionOnward';
import CollectionPieces from '@/components/catalogue/CollectionPieces';
import ScrollArrow from '@/components/catalogue/ScrollArrow';
import { slug as toSlug } from '@/components/collections/slug';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { COLLECTIONS, ROUTES } from '@/content/marquis';
import { collectionPieces } from '@/lib/catalogue';
import { isMember } from '@/lib/members';

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props['params']) => {
  const { slug } = await params;
  return COLLECTIONS.find((c) => toSlug(c.name) === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return c ? pageMeta(`${c.name} Collection`, c.short) : {};
}

// One collection: its story and room, then its pieces. Styles: "Collection and product pages" in app.css.
export default async function CollectionPage({ params }: Props) {
  const c = await find(params);
  if (!c) notFound();
  const i = COLLECTIONS.indexOf(c);
  const n = COLLECTIONS.length;
  const stop = (k: number) => {
    const to = COLLECTIONS[(k + n) % n];
    return { name: to.name, href: `${ROUTES.collections}/${toSlug(to.name)}` };
  };
  const shelf = collectionPieces(toSlug(c.name), await isMember());
  const count = shelf.pieces.length + shelf.teasers.length;
  return (
    <main className="page mm-cat-page">
      <section className="mm-shelf -collection" string="" string-id="collection" data-header-color="light">
        <nav className="crumbs" aria-label="Breadcrumb"><TLink className="-nl" href={ROUTES.collections}>Collections</TLink> <span aria-current="page">{c.name}</span></nav>
        <header className="hero">
          <div className="words">
            <p className="no">Collection N° {String(i + 1).padStart(2, '0')}</p>
            <h1>{c.name}</h1>
            <p className="mood">{c.mood}</p>
            <p className="story">{c.description}</p>
            {count > 0 && <p className="tally">{count} {count === 1 ? 'piece' : 'pieces'} <span>Made to order</span></p>}
          </div>
          {/* Cut-out of the collection's cover piece (the same one as on its card on /collections); no room render. */}
          <div className="piece"><img src={`/catalogue/covers/${toSlug(c.name)}.webp`} alt={`A piece from the ${c.name} collection`} /></div>
          {count > 0 && <ScrollArrow href="#pieces">Explore the pieces</ScrollArrow>}
        </header>
        <CollectionPieces id="pieces" title={`${c.name} collection`} {...shelf} />
        <CollectionOnward prev={stop(i - 1)} next={stop(i + 1)} about={`the ${c.name} collection`} />
      </section>
      <MainFooter home id="places" scope="data-v-e3595c40" />
    </main>
  );
}
