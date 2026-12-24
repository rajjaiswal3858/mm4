'use client';

// One piece on a rounded square card. Pointing at it (or reaching it with the keyboard) raises its description.
import TLink from '../app/TLink';
import Photo from './Photo';
import { Piece } from './types';

const SIZES = '(min-width: 1280px) 22vw, (min-width: 700px) 32vw, 48vw';

export default function PieceCard({ piece }: { piece: Piece }) {
  return (
    <li className="mm-ticket mm-piece">
      <div className="shot">
        {/* The whole photo, uncropped; behind it, its two outer edges are stretched to carry the backdrop to the sides of the card. */}
        {piece.photo ? <><div className="back" aria-hidden="true">{[0, 1].map((side) => <span key={side}><Photo slug={piece.slug} alt="" sizes={SIZES} /></span>)}</div><Photo slug={piece.slug} alt={piece.name} sizes={SIZES} /></> : <span className="soon">Photograph on request</span>}
      </div>
      <div className="info">
        <h3>{piece.name}</h3>
        <div className="more"><p>{piece.description}</p></div>
      </div>
      <TLink className="-nl cover" href={`/product/${piece.slug}`} aria-label={piece.name} />
    </li>
  );
}
