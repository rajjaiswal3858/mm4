import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/app/TLink';
import CollectionPieces from '@/components/catalogue/CollectionPieces';
import EnquireButton from '@/components/catalogue/EnquireButton';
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
  const next = COLLECTIONS[(i + 1) % COLLECTIONS.length];
  const room = c.image.replace('/images/marquis/collections/', '/marquis/collections/page/');
  return (
    <main className="page mm-cat-page">
      <section className="mm-shelf" string="" string-id="collection" data-header-color="light">
        <nav className="crumbs" aria-label="Breadcrumb"><TLink className="-nl" href={ROUTES.collections}>Collections</TLink> <span aria-current="page">{c.name}</span></nav>
        <div className="intro">
          <div>
            <p className="no">N° {String(i + 1).padStart(2, '0')}</p>
            <h1>{c.name}</h1>
            <p className="mood">{c.mood}</p>
            <p className="story">{c.description}</p>
          </div>
          <img src={`/images/sized/1920${room}`} srcSet={`/images/sized/960${room} 960w, /images/sized/1920${room} 1920w`} sizes="(min-width: 1024px) 50vw, 100vw" alt={`Interior from the ${c.name} collection`} />
        </div>
        <CollectionPieces title={`${c.name} collection`} {...collectionPieces(toSlug(c.name), await isMember())} />
        <div className="onward">
          <EnquireButton about={`the ${c.name} collection`}>Enquire about this collection</EnquireButton>
          <TLink className="-nl" href={`${ROUTES.collections}/${toSlug(next.name)}`}>Next: {next.name}</TLink>
        </div>
      </section>
      <MainFooter home id="places" scope="data-v-e3595c40" />
    </main>
  );
}
