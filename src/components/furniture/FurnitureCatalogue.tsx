'use client';

// Furniture › every piece with its size and materials, filtered by type.
import { useState } from 'react';
import { PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { BaseImage } from '../base/Base';

const PIECES = Object.values(PRODUCTS);
const TYPES = [
  { label: 'All pieces', category: '' },
  { label: 'Sofas', category: 'Sofa' },
  { label: 'Center tables', category: 'Center Table' },
  { label: 'Consoles', category: 'Console' },
  { label: 'Chairs', category: 'Chair' },
];

export default function FurnitureCatalogue() {
  const [type, setType] = useState('');
  return (
    <section className="mm-furn-list" string="" string-id="furniture-list" data-header-color="dark">
      <div className="top">
        <h2>The pieces</h2>
        <div className="types" role="group" aria-label="Show by type">
          {TYPES.map((t) => (
            <button key={t.label} type="button" aria-pressed={type === t.category} onClick={() => setType(t.category)}>{t.label}</button>
          ))}
        </div>
      </div>
      <ul>
        {PIECES.map((p) => (
          <li key={p.name} hidden={!!type && p.category !== type}>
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
    </section>
  );
}
