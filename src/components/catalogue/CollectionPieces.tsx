'use client';

// Collection and category pages › their pieces. A collection is filtered here by category; a category page
// passes links to the other categories instead (children). Guests see the open ones; the members-only ones
// follow in the same grid as blurred cards: they finish the last row of open pieces, then fill one row more
// (two on phones), which carries the button that asks for the members code.
import { ReactNode, useEffect, useRef, useState } from 'react';
import { bus } from '@/lib/bus';
import MembersForm from './MembersForm';
import PieceCard from './PieceCard';
import ProductCodeSearch from './ProductCodeSearch';
import { Piece, Teaser } from './types';
import { useDialog } from './useDialog';

export default function CollectionPieces({ title, pieces, teasers, categories, children, id }: { title: string; pieces: Piece[]; teasers: Teaser[]; categories: string[]; children?: ReactNode; id?: string }) {
  const [category, setCategory] = useState('');
  const dialog = useDialog();
  const fits = (p: { categories: string[] }) => !category || p.categories.includes(category);
  const shown = pieces.filter(fits);
  const locked = teasers.filter(fits);

  // Columns of the grid (app.css: 2, 3 from 700px, 4 from 1280px), to end the blurred cards on a full row.
  const [cols, setCols] = useState(4);
  useEffect(() => {
    const queries = [window.matchMedia('(min-width: 700px)'), window.matchMedia('(min-width: 1280px)')];
    const read = () => setCols(2 + queries.filter((q) => q.matches).length);
    read();
    queries.forEach((q) => q.addEventListener('change', read));
    return () => queries.forEach((q) => q.removeEventListener('change', read));
  }, []);
  const blurred = locked.length ? (cols - (shown.length % cols)) % cols + (cols === 2 ? 4 : cols) : 0;
  const rows = (shown.length + blurred) / cols;

  // Cards rise into place as they come on screen, one after the other within a row (app.css: mm-rise).
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const card = e.target as HTMLElement;
        card.style.setProperty('--d', `${Math.min(i, 7) * 0.08}s`);
        card.classList.add('-in');
        io.unobserve(card);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    // --n: the card's place in the grid, for the light that travels from card to card.
    list.current!.querySelectorAll<HTMLElement>('.mm-piece').forEach((card, n) => card.style.setProperty('--n', String(n)));
    list.current!.querySelectorAll('.mm-piece:not(.-in)').forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, [category, shown.length, blurred]);

  return (
    <div id={id} tabIndex={id ? -1 : undefined} className="mm-pieces">
      <ProductCodeSearch />
      {children ? (
        <nav className="filter" aria-label="Filter by categories">
          <p>Filter by categories</p>
          {children}
        </nav>
      ) : <div className="filter" role="group" aria-label="Filter by categories">
        <p>Filter by categories</p>
        <div>
          <button type="button" aria-pressed={!category} onClick={() => setCategory('')}>All products</button>
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>
          ))}
        </div>
      </div>}
      {/* --px, --py: the pointer, for the gold light that follows it behind the cards. */}
      <div className="list" onPointerMove={(e) => { const box = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--px', `${e.clientX - box.left}px`); e.currentTarget.style.setProperty('--py', `${e.clientY - box.top}px`); }}>
        <p className="mm-sr" aria-live="polite">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'} shown</p>
        <ul ref={list}>
          {shown.map((p) => <PieceCard key={p.slug} piece={p} />)}
          {/* The smudges are repeated when there are fewer members-only pieces than cards to fill. */}
          {Array.from({ length: blurred }, (_, i) => locked[i % locked.length]).map((t, i) => (
            <li key={`locked-${i}`} className="mm-ticket mm-piece -locked" aria-hidden="true"><div className="shot">{t.blur && <img src={t.blur} alt="" />}</div><div className="info" /></li>
          ))}
          {/* Laid over the last row, which is all blurred cards. */}
          {blurred > 0 && (
            <li className="ask" style={{ gridRow: rows }}>
              <p>{locked.length} more {locked.length === 1 ? 'piece' : 'pieces'} for members</p>
              <button type="button" className="mm-btn" onClick={dialog.open}>View all products</button>
            </li>
          )}
        </ul>
      </div>

      <dialog {...dialog.props} className="mm-dialog" aria-labelledby="mm-members-title">
        <div className="in">
          <button type="button" className="close" onClick={dialog.close}>Close</button>
          <h2 id="mm-members-title">Members only</h2>
          <p>Enter your members code to view every piece in the {title}.</p>
          <MembersForm onDone={dialog.close} />
          <p className="help">
            No code yet?{' '}
            <button type="button" onClick={() => { dialog.ref.current!.addEventListener('close', () => setTimeout(() => bus.emit('toggle-form', 'becoming a member')), { once: true }); dialog.close(); }}>Ask about membership</button>
          </p>
        </div>
      </dialog>
    </div>
  );
}
