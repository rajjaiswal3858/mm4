'use client';

// Search by product code (SKU): the server finds the piece and the visitor is taken straight to its page.
// A members-only piece asks a guest for the members code first, then opens. Styles: ".mm-code" in app.css.
import { FormEvent, useId, useRef, useState } from 'react';
import { useApp } from '../app/AppShell';
import MembersForm from './MembersForm';
import { useDialog } from './useDialog';

export default function ProductCodeSearch() {
  const { navigate } = useApp();
  const id = useId();
  const dialog = useDialog();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const search = async () => {
    const code = input.current!.value.trim();
    if (!code) return setError('Enter a product code.');
    setBusy(true);
    setError('');
    try {
      const r = await fetch(`/api/product-code?code=${encodeURIComponent(code)}`);
      if (r.ok) navigate((await r.json()).href);
      else if (r.status === 403) dialog.open();
      else setError(r.status === 404 ? `No piece has the code “${code}”. Please check it and try again.` : 'Something went wrong. Please try again.');
    } catch {
      setError('We could not reach the server. Please try again.');
    }
    setBusy(false);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); search(); };

  return (
    <>
      <form className="mm-code" role="search" onSubmit={submit} noValidate>
        <label htmlFor={id}>Search by product code</label>
        <div>
          <input ref={input} id={id} name="code" type="search" placeholder="e.g. OCCH02D25" autoComplete="off" autoCapitalize="characters" spellCheck={false} maxLength={40} aria-invalid={!!error} aria-describedby={`${id}-e`} onChange={() => error && setError('')} />
          <button type="submit" className="mm-btn" disabled={busy}>{busy ? 'Searching' : 'Find piece'}</button>
        </div>
        <p id={`${id}-e`} role="alert">{error}</p>
      </form>

      <dialog {...dialog.props} className="mm-dialog" aria-labelledby={`${id}-t`}>
        <div className="in">
          <button type="button" className="close" onClick={dialog.close}>Close</button>
          <h2 id={`${id}-t`}>Members only</h2>
          <p>The piece with this product code is shown to members. Enter your members code to view it.</p>
          <MembersForm onDone={() => { dialog.close(); search(); }} />
        </div>
      </dialog>
    </>
  );
}
