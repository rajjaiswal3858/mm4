'use client';

// Collections › one section per collection. Evening interiors run edge to edge on black; daylight ones
// sit beside their text on cream, with the furniture that belongs to the collection underneath.
import { COLLECTIONS, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';
import { BaseImage } from '../base/Base';
import { jump, slug } from './jump';

const EVENING = ['Astronomica', 'Circus', 'Metamorphosis'];
// Daylight sections with the text on the left, so neighbours alternate.
const FLIPPED = ['Angel', 'Jungle Book', 'Misr'];

export default function CollectionChapters() {
  return (
    <>
      {COLLECTIONS.map((c, i) => {
        const evening = EVENING.includes(c.name);
        const next = COLLECTIONS[i + 1];
        const piece = Object.values(PRODUCTS).find((p) => p.collection === c.name && p.cardCutout && p.dimensions);
        return (
          <section
            key={c.name}
            id={slug(c.name)}
            tabIndex={-1}
            aria-labelledby={`${slug(c.name)}-title`}
            className={`mm-col ${evening ? '-evening' : '-day'}${FLIPPED.includes(c.name) ? ' -flip' : ''}`}
            string=""
            string-id={`collection-${slug(c.name)}`}
            data-header-color={evening ? 'light' : 'dark'}
          >
            <BaseImage fit className="photo" src={c.image} alt={`Interior from the ${c.name} collection`} />
            <h2 id={`${slug(c.name)}-title`}>{c.name}</h2>
            <div className="text">
              <p className="mood">{c.mood}</p>
              <p className="story">{c.description}</p>
              {!piece && <p className="signature">{c.signature}</p>}
              <div className="act">
                <BaseButton text="Enquire" big ariaLabelledby={`Enquire about the ${c.name} collection`} onClick={() => bus.emit('toggle-form', `the ${c.name} collection`)} />
                <a className="next" href={next ? `#${slug(next.name)}` : '#all-collections'} onClick={jump}>
                  {next ? `Next: ${next.name}` : 'Back to all collections'}
                </a>
              </div>
            </div>
            {piece && (
              <div className="piece">
                <BaseImage src={piece.cardCutout!} alt={piece.name} />
                <div>
                  <h3>{piece.name}</h3>
                  <p>{piece.dimensions}</p>
                  <p>{piece.materials}</p>
                </div>
              </div>
            )}
          </section>
        );
      })}
    </>
  );
}
