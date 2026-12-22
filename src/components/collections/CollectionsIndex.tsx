'use client';

// Collections › opening: the title and a list of every collection. On desktop the pointed-at (or
// focused) collection fills the rounded square on the right; on phones each row carries its own thumbnail.
import { useState } from 'react';
import { COLLECTIONS } from '@/content/marquis';
import { BaseImage } from '../base/Base';
import { jump, slug } from './jump';

export default function CollectionsIndex() {
  const [active, setActive] = useState(0);
  return (
    <section id="all-collections" tabIndex={-1} className="mm-col-index" string="" string-id="collections-index" data-header-color="dark">
      <div className="head">
        <h1>Collections</h1>
        <p>Each collection tells a story, capturing the essence of its inspiration.</p>
      </div>
      <ul>
        {COLLECTIONS.map((c, i) => (
          <li key={c.name} className={i === active ? '-on' : undefined}>
            <a href={`#${slug(c.name)}`} onClick={jump} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
              <span className="name">{c.name}</span>
              <span className="mood">{c.mood}</span>
              <BaseImage fit className="view" src={c.image} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
