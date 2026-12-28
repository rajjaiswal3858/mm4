'use client';

// Furniture › every piece with its size and materials, filtered by category. Links such as
// /furniture#center-table (header menu) open it with that category chosen.
import { useEffect, useState } from 'react';
import { CATEGORIES, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { BaseImage } from '../base/Base';

const PIECES = Object.values(PRODUCTS);
const ALL = CATEGORIES.flatMap((c) => [c, ...(c.children ?? [])]);

export default function FurnitureCatalogue() {
  const [type, setType] = useState('');
  useEffect(() => {
    const pick = (hash: string) => setType(ALL.some((c) => c.slug === hash) ? hash : '');
    const fromUrl = () => pick(window.location.hash.slice(1));
    fromUrl();
    window.addEventListener('hashchange', fromUrl);
    const off = bus.on('hash-target', pick);
    return () => { window.removeEventListener('hashchange', fromUrl); off(); };
  }, []);

  const current = ALL.find((c) => c.slug === type);
  const group = CATEGORIES.find((c) => c.slug === type || c.children?.some((s) => s.slug === type));
  const listed = (category: string) => !current || current.match.includes(category);
  return (
    <section className="mm-furn-list" string="" string-id="furniture-list" data-header-color="dark" data-hash-target="" tabIndex={-1}>
      <div className="top">
        <h2>The pieces</h2>
        <div className="types" role="group" aria-label="Show by type">
          <button type="button" aria-pressed={!type} onClick={() => setType('')}>All pieces</button>
          {CATEGORIES.map((c) => (
            <button key={c.slug} type="button" aria-pressed={group === c} onClick={() => setType(c.slug)}>{c.name}</button>
          ))}
        </div>
        {group?.children && (
          <div key={group.slug} className="types -kinds" role="group" aria-label={`Kinds: ${group.name}`}>
            {group.children.map((s) => (
              <button key={s.slug} type="button" aria-pressed={type === s.slug} onClick={() => setType(s.slug)}>{s.name}</button>
            ))}
          </div>
        )}
      </div>
      <ul>
        {PIECES.map((p) => (
          <li key={p.name} hidden={!listed(p.category)}>
            {/* Cut-outs stand on the white tile; pieces photographed on a backdrop fill it. */}
            <BaseImage fit={!p.cutout} className={p.cutout ? 'tile -cut' : 'tile'} src={p.cutout ?? p.card} alt={p.name} />
            <h3>{p.name}</h3>
            {p.collection && p.collection !== 'Accessories' && <p className="from">{p.collection} collection</p>}
            {p.dimensions && <p>{p.dimensions}</p>}
            {p.materials && <p>{p.materials}</p>}
            <button type="button" aria-label={`Enquire about the ${p.name}`} onClick={() => bus.emit('toggle-form', `the ${p.name}`)}>Enquire</button>
          </li>
        ))}
      </ul>
      {current && !PIECES.some((p) => listed(p.category)) && (
        <div key={current.slug} className="none">
          <h3>{current.name}</h3>
          <p>Pieces in this category are not shown online yet. Tell us what you have in mind, and a Marquis Manor designer will be in touch.</p>
          <button type="button" onClick={() => bus.emit('toggle-form', `the ${current.name} category`)}>Enquire</button>
        </div>
      )}
    </section>
  );
}
