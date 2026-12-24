import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TLink from '@/components/app/TLink';
import CollectionPieces from '@/components/catalogue/CollectionPieces';
import EnquireButton from '@/components/catalogue/EnquireButton';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { ROUTES } from '@/content/marquis';
import { findProduct } from '@/lib/catalogue';
import { CATEGORY_TREE, Category, categorySize, findCategory, piecesOf } from '@/lib/categories';
import { isMember } from '@/lib/members';

type Props = { params: Promise<{ slug: string }> };
const leadOf = (c: Category) => (c.scene ? findProduct(c.scene) : undefined);
const url = (c: Category) => `${ROUTES.furniture}/${c.slug}`;

const room = (c: Category, w: number) => `/images/sized/${w}/marquis/scenes/category-${c.slug}.webp`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = findCategory((await params).slug);
  if (!found) return {};
  const { category: c } = found;
  // Chairs: the description of the live page. The other live pages have none.
  return pageMeta(c.name, c.slug === 'chairs' ? 'Explore luxury chairs by Marquis Manor, featuring bespoke high back, accent and statement chairs crafted with premium materials, distinctive designs and refined finishes.' : leadOf(c)?.description);
}

// One category: a piece that introduces it, then all its pieces. Styles: "Collection and product pages" in app.css.
export default async function CategoryPage({ params }: Props) {
  const found = findCategory((await params).slug);
  if (!found) notFound();
  const { category: c, top } = found;
  const size = categorySize(c);
  const lead = leadOf(c);
  const next = CATEGORY_TREE[(CATEGORY_TREE.indexOf(top) + 1) % CATEGORY_TREE.length];
  const link = (k: Category) => (
    <TLink className="-nl" href={url(k)} aria-current={k === c ? 'page' : undefined}>{k.name} <small>{categorySize(k)}</small></TLink>
  );
  return (
    <main className="page mm-cat-page">
      <section className="mm-shelf" string="" string-id="category" data-header-color="light">
        <nav className="crumbs" aria-label="Breadcrumb">
          <TLink className="-nl" href={ROUTES.furniture}>Categories</TLink> {top !== c && <TLink className="-nl" href={url(top)}>{top.name}</TLink>} <span aria-current="page">{c.name}</span>
        </nav>
        <div className="intro -category">
          <div>
            {size > 0 && <p className="no">{size} {size === 1 ? 'piece' : 'pieces'}</p>}
            <h1 className="-lrg" aria-label={c.name} string="split" string-split="char[random(0,10)]">{c.name}</h1>
            {lead && (
              <>
                <p className="mood"><TLink className="-nl" href={`/product/${lead.slug}`}>{lead.name}</TLink></p>
                <p className="story">{lead.description}</p>
              </>
            )}
            {!size && <p className="story">Pieces in this category are not shown online yet. Tell us what you have in mind, and a Marquis Manor designer will be in touch.</p>}
          </div>
          {lead && (
            <div className="mm-ticket stage">
              <img src={room(c, 1920)} srcSet={[960, 1920, 2880].map((w) => `${room(c, w)} ${w}w`).join(', ')} sizes="(min-width: 1024px) 50vw, 100vw" alt={`${lead.name} in a room`} />
              <TLink className="-nl cover" href={`/product/${lead.slug}`} aria-label={`View the ${lead.name}`} />
            </div>
          )}
        </div>
        {size > 0 && (
          <CollectionPieces key={c.slug} title={`${c.name} category`} {...piecesOf(c, await isMember())}>
            <ul>
              {CATEGORY_TREE.map((t) => (
                <li key={t.slug}>
                  {link(t)}
                  {t === top && t.kinds.some(categorySize) && <ul>{t.kinds.filter(categorySize).map((k) => <li key={k.slug}>{link(k)}</li>)}</ul>}
                </li>
              ))}
            </ul>
          </CollectionPieces>
        )}
        <div className="onward">
          <EnquireButton about={`the ${c.name} category`}>Enquire about this category</EnquireButton>
          <TLink className="-nl" href={url(next)}>Next: {next.name}</TLink>
        </div>
      </section>
      <MainFooter home id="objects" scope="data-v-e734a846" />
    </main>
  );
}
