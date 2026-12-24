import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import TLink from '@/components/app/TLink';
import EnquireButton from '@/components/catalogue/EnquireButton';
import MembersForm from '@/components/catalogue/MembersForm';
import PieceCard from '@/components/catalogue/PieceCard';
import ProductGallery from '@/components/catalogue/ProductGallery';
import { slug as toSlug } from '@/components/collections/slug';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { COLLECTIONS, ROUTES } from '@/content/marquis';
import { collectionPieces, findProduct } from '@/lib/catalogue';
import { categoryLink } from '@/lib/categories';
import { isMember } from '@/lib/members';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = findProduct((await params).slug);
  if (!p) return {};
  return p.open || (await isMember()) ? pageMeta(p.name, p.description) : { ...pageMeta('Members only'), robots: { index: false } };
}

// One piece, with the content of its page on themarquismanor.com. Members-only pieces ask for the code first.
export default async function ProductPage({ params }: Props) {
  const p = findProduct((await params).slug);
  if (!p) notFound();
  const member = await isMember();
  const collection = COLLECTIONS.find((c) => toSlug(c.name) === p.collection)!;
  const back = `${ROUTES.collections}/${p.collection}`;
  const crumbs = (last: string) => (
    <nav className="crumbs" aria-label="Breadcrumb">
      <TLink className="-nl" href={ROUTES.collections}>Collections</TLink> <TLink className="-nl" href={back}>{collection.name}</TLink> <span aria-current="page">{last}</span>
    </nav>
  );

  if (!p.open && !member) {
    return (
      <main className="page mm-cat-page">
        <section className="mm-shelf" string="" string-id="product" data-header-color="light">
          {crumbs('Members only')}
          <div className="gate mm-ticket">
            <h1>Members only</h1>
            <p>This piece from the {collection.name} collection is shown to members. Enter your members code to view it.</p>
            <MembersForm />
          </div>
        </section>
        <MainFooter home id="places" scope="data-v-e3595c40" />
      </main>
    );
  }

  const specs = [['Dimensions', p.dimensions], ['Technique', p.technique], ['Material & Finishes', p.materials], ['Customization', p.customization]] as const;
  const finishes = p.variations.map(findProduct).filter((v) => v && (v.open || member));
  const more = collectionPieces(p.collection, member).pieces;
  const at = more.findIndex((m) => m.slug === p.slug);
  const related = [...more.slice(at + 1), ...more.slice(0, Math.max(at, 0))].slice(0, 4);

  return (
    <main className="page mm-cat-page">
      <section className="mm-shelf" string="" string-id="product" data-header-color="light">
        {crumbs(p.name)}
        <div className="mm-product">
          <ProductGallery key={p.slug} slug={p.slug} name={p.name} images={p.images} />
          <div className="about">
            <h1>{p.name}</h1>
            <p className="story">{p.description}</p>
            <EnquireButton about={`the ${p.name}${p.sku ? ` (${p.sku})` : ''}`}>Add to enquiry</EnquireButton>
            {finishes.length > 1 && (
              <div className="finishes">
                <h2>Variations</h2>
                <ul>
                  {finishes.map((v, i) => (
                    <li key={v!.slug}>
                      <TLink className="-nl" href={`/product/${v!.slug}`} aria-label={`Variation ${i + 1}: ${v!.name}`} aria-current={v!.slug === p.slug ? 'page' : undefined}>
                        {v!.images.length > 0 && <img src={`/catalogue/${v!.slug}/1-960.webp`} alt="" loading="lazy" />}
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <dl>
              {specs.map(([title, text]) => text.length > 0 && (
                <div key={title}><dt>{title}</dt>{text.map((t) => <dd key={t}>{t}</dd>)}</div>
              ))}
              <div><dt>Collection</dt><dd><TLink className="-nl" href={back}>{collection.name}</TLink></dd></div>
              {p.categories.length > 0 && <div><dt>Category</dt><dd>{p.categories.map((c, i) => <Fragment key={c}>{i > 0 && ', '}<TLink className="-nl" href={categoryLink(c) ?? ROUTES.furniture}>{c}</TLink></Fragment>)}</dd></div>}
              {p.sku && <div><dt>SKU</dt><dd>{p.sku}</dd></div>}
            </dl>
          </div>
        </div>
        {related.length > 0 && (
          <div className="related">
            <h2>More from {collection.name}</h2>
            <ul>{related.map((r) => <PieceCard key={r.slug} piece={r} />)}</ul>
          </div>
        )}
      </section>
      <MainFooter home id="places" scope="data-v-e3595c40" />
    </main>
  );
}
