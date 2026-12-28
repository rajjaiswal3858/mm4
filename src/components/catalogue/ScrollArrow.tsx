'use client';

// The arrow under a collection's opening: it glides to the pieces, and steps aside once the visitor scrolls.
import { useEffect, useState } from 'react';
import { jump } from '../collections/jump';

export default function ScrollArrow({ href, children }: { href: string; children: string }) {
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const check = () => setGone(window.scrollY > 140);
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);
  return (
    <a className={gone ? 'cue -gone' : 'cue'} href={href} onClick={jump} tabIndex={gone ? -1 : undefined}>
      <span>{children}</span>
      <i aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d="M12 3v17M5 13l7 7 7-7" /></svg>
      </i>
    </a>
  );
}
