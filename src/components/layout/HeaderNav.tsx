'use client';

// The Collections and Categories menus. HeaderPanel drops down from the header on desktop; MenuList is
// the same content inside the full-screen menu on phones. Styles: "Header menus" at the end of app.css.
import { CSSProperties, useEffect, useState } from 'react';
import { CATEGORIES, COLLECTIONS, menuPhoto, ROUTES } from '@/content/marquis';
import TLink from '../app/TLink';
import { slug } from '../collections/jump';

export type NavKey = 'collections' | 'categories';

const order = (i: number) => ({ '--i': String(i) }) as CSSProperties;
const collectionUrl = (name: string) => `${ROUTES.collections}/${slug(name)}`;
const categoryUrl = (s: string) => `${ROUTES.furniture}/${s}`;

// Two columns, in the order of the menu on themarquismanor.com.
const COLUMNS = [
  ['Accessories', 'Astronomica', 'Marquis Sustainable', 'House of Cards', 'Metamorphosis'],
  ['Angel', 'Bagicha', 'Circus', 'Jungle Book', 'Misr', 'Ocean'],
];

export function HeaderPanel({ open, onPick }: { open: NavKey | null; onPick: () => void }) {
  // The last menu stays in place while the panel closes.
  const [shown, setShown] = useState<NavKey>('collections');
  // Pictures are fetched the first time a menu opens.
  const [seen, setSeen] = useState<NavKey[]>([]);
  const [collection, setCollection] = useState('Ocean');
  const [category, setCategory] = useState(CATEGORIES[0].slug);
  useEffect(() => {
    if (!open) return;
    setShown(open);
    setSeen((s) => (s.includes(open) ? s : [...s, open]));
  }, [open]);

  const layer = (key: NavKey) => `layer -${key}${(open ?? shown) === key ? ' -on' : ''}`;

  return (
    <>
      <span className={open ? 'mm-nav-shade -open' : 'mm-nav-shade'} />
      <div className={open ? 'mm-nav -open' : 'mm-nav'}>
        <nav className={layer('collections')} aria-label="Collections">
          {COLUMNS.map((names, col) => (
            <ul key={col}>
              {col === 0 && (
                <li style={order(0)}>
                  <TLink className="-nl" href={ROUTES.collections} onClick={onPick}><span>All Collections</span></TLink>
                </li>
              )}
              {names.map((name, i) => (
                <li key={name} style={order(i + 1)} className={name === collection ? '-on' : undefined} onMouseEnter={() => setCollection(name)} onFocus={() => setCollection(name)}>
                  <TLink className="-nl" href={collectionUrl(name)} onClick={onPick}><span>{name}</span></TLink>
                </li>
              ))}
            </ul>
          ))}
          <div className="view" aria-hidden="true">
            {seen.includes('collections') && COLLECTIONS.map((c) => (
              <img key={c.name} src={menuPhoto(slug(c.name))} alt="" className={c.name === collection ? '-on' : undefined} />
            ))}
          </div>
        </nav>

        <nav className={layer('categories')} aria-label="Categories">
          <ul>
            {CATEGORIES.map((c, i) => (
              <li key={c.slug} style={order(i)} className={c.slug === category ? '-on' : undefined} onMouseEnter={() => setCategory(c.slug)} onFocus={() => setCategory(c.slug)}>
                <TLink className="-nl" href={categoryUrl(c.slug)} onClick={onPick}>
                  <span>{c.name}</span>
                  {c.children && <i className="more" />}
                </TLink>
              </li>
            ))}
          </ul>
          <div className="subs">
            {CATEGORIES.filter((c) => c.children).map((c) => (
              <ul key={c.slug} aria-label={c.name} className={c.slug === category ? '-on' : undefined}>
                {c.children!.map((s, i) => (
                  <li key={s.slug} style={order(i)}>
                    <TLink className="-nl" href={categoryUrl(s.slug)} onClick={onPick}><span>{s.name}</span></TLink>
                  </li>
                ))}
              </ul>
            ))}
          </div>
          <div className="view -pieces" aria-hidden="true">
            {seen.includes('categories') && CATEGORIES.map((c) => (
              <img key={c.slug} src={menuPhoto(c.slug)} alt="" className={c.slug === category ? '-on' : undefined} />
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}

export function MenuList({ menu, onBack, onPick }: { menu: NavKey; onBack: () => void; onPick: () => void }) {
  return (
    <nav className={`mm-menu-list -${menu}`} aria-label={menu === 'collections' ? 'Collections' : 'Categories'}>
      <button type="button" className="back" onClick={onBack} autoFocus>Back</button>
      <ul>
        {menu === 'collections' ? (
          <>
            <li style={order(0)}><TLink className="-nl" href={ROUTES.collections} onClick={onPick}><span>All Collections</span></TLink></li>
            {COLLECTIONS.map((c, i) => (
              <li key={c.name} style={order(i + 1)}><TLink className="-nl" href={collectionUrl(c.name)} onClick={onPick}><span>{c.name}</span></TLink></li>
            ))}
          </>
        ) : (
          <>
            <li style={order(0)}><TLink className="-nl" href={ROUTES.furniture} onClick={onPick}><span>All Pieces</span></TLink></li>
            {CATEGORIES.map((c, i) => (
              <li key={c.slug} style={order(i + 1)}>
                <TLink className="-nl" href={categoryUrl(c.slug)} onClick={onPick}><span>{c.name}</span></TLink>
                {c.children && (
                  <div className="kinds">
                    {c.children.map((s) => <TLink key={s.slug} className="-nl" href={categoryUrl(s.slug)} onClick={onPick}>{s.name}</TLink>)}
                  </div>
                )}
              </li>
            ))}
          </>
        )}
      </ul>
    </nav>
  );
}
