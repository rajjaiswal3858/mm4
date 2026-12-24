'use client';

// Asks for the members code. The server answers and sets the cookie; the page is then rendered again in full.
import { useRouter } from 'next/navigation';
import { FormEvent, useId, useState, useTransition } from 'react';

export default function MembersForm({ onDone }: { onDone?: () => void }) {
  const router = useRouter();
  const id = useId();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [refreshing, refresh] = useTransition();

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get('code') ?? '');
    if (!code.trim()) return setError('Enter your members code.');
    setBusy(true);
    setError('');
    try {
      const r = await fetch('/api/members', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code }) });
      if (r.ok) {
        onDone?.();
        refresh(() => router.refresh());
      } else setError(r.status === 401 ? 'That code is not right. Please check it and try again.' : 'Something went wrong. Please try again.');
    } catch {
      setError('We could not reach the server. Please try again.');
    }
    setBusy(false);
  };

  return (
    <form className="mm-members" onSubmit={submit} noValidate>
      <label htmlFor={id}>Members code</label>
      <input id={id} name="code" type="password" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={100} aria-invalid={!!error} aria-describedby={`${id}-e`} />
      <p id={`${id}-e`} role="alert">{error}</p>
      <button type="submit" className="mm-btn" disabled={busy || refreshing}>{busy || refreshing ? 'Checking' : 'View all products'}</button>
    </form>
  );
}
