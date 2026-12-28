'use client';

// Collection and category pages › their pieces. A collection is filtered here by category; a category page
// passes links to the other categories instead (children). Guests see the open ones; the members-only ones
// follow as blurred cards under a button that asks for the members code.
import { ReactNode, useState } from 'react';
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
      <div className="list">
        <p className="mm-sr" aria-live="polite">{shown.length} {shown.length === 1 ? 'piece' : 'pieces'} shown</p>
        <ul>{shown.map((p) => <PieceCard key={p.slug} piece={p} />)}</ul>
        {locked.length > 0 && (
          <div className="locked">
            <ul aria-hidden="true">
              {locked.slice(0, 8).map((t, i) => (
                <li key={i} className="mm-ticket mm-piece"><div className="shot">{t.blur && <img src={t.blur} alt="" />}</div><div className="info" /></li>
              ))}
            </ul>
            <div className="ask">
              <p>{locked.length} more {locked.length === 1 ? 'piece' : 'pieces'} for members</p>
              <button type="button" className="mm-btn" onClick={dialog.open}>View all products</button>
            </div>
          </div>
        )}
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
