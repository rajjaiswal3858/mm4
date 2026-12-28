'use client';

// One piece on a rounded square card. Pointing at it (or reaching it with the keyboard) raises its description.
// Under a mouse the card also leans towards the pointer, with a glare where the pointer is (app.css: "Piece cards in motion").
import { PointerEvent } from 'react';
import TLink from '../app/TLink';
import Photo from './Photo';
import { Piece } from './types';

const SIZES = '(min-width: 1280px) 22vw, (min-width: 700px) 32vw, 48vw';

// Where the pointer is on the card: --rx and --ry run from -1 to 1 from its centre, --mx and --my are percentages.
const lean = (e: PointerEvent<HTMLLIElement>) => {
  if (e.pointerType !== 'mouse') return;
  const card = e.currentTarget, box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height;
  card.style.setProperty('--rx', (x * 2 - 1).toFixed(3));
  card.style.setProperty('--ry', (y * 2 - 1).toFixed(3));
  card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
  card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
};
const straighten = (e: PointerEvent<HTMLLIElement>) => { e.currentTarget.style.setProperty('--rx', '0'); e.currentTarget.style.setProperty('--ry', '0'); };

export default function PieceCard({ piece }: { piece: Piece }) {
  return (
    <li className="mm-ticket mm-piece" onPointerMove={lean} onPointerLeave={straighten}>
      <div className="shot">
        {/* The whole photo, uncropped; behind it, its two outer edges are stretched to carry the backdrop to the sides of the card. */}
        {piece.photo ? <><div className="back" aria-hidden="true">{[0, 1].map((side) => <span key={side}><Photo slug={piece.slug} alt="" sizes={SIZES} /></span>)}</div><Photo slug={piece.slug} alt={piece.name} sizes={SIZES} /></> : <span className="soon">Photograph on request</span>}
      </div>
      <div className="info">
        <h3>{piece.name}</h3>
        <div className="more"><p>{piece.description}</p></div>
      </div>
      <span className="glare" aria-hidden="true" />
      <span className="ring" aria-hidden="true" />
      <TLink className="-nl cover" href={`/product/${piece.slug}`} aria-label={piece.name} />
    </li>
  );
}
