'use client';

// Under a collection's pieces: arrows to the previous and next collection. They arrive when the visitor
// scrolls down to them (class -in). Styles: "Collection page" at the end of app.css.
import { useEffect, useRef, useState } from 'react';
import TLink from '../app/TLink';
import EnquireButton from './EnquireButton';

type Stop = { name: string; href: string };

const Arrow = () => (
  <i aria-hidden="true">
    <svg viewBox="0 0 24 24"><path d="M3 12h17M13 5l7 7-7 7" /></svg>
  </i>
);

export default function CollectionOnward({ prev, next, about }: { prev: Stop; next: Stop; about: string }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setSeen(true);
      io.disconnect();
    }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  return (
    <nav ref={ref} className={seen ? 'onward -arrows -in' : 'onward -arrows'} aria-label="More collections">
      <TLink className="-nl go -prev" href={prev.href}>
        <Arrow />
        <span><small>Previous collection</small><b>{prev.name}</b></span>
      </TLink>
      <EnquireButton about={about}>Enquire about this collection</EnquireButton>
      <TLink className="-nl go -next" href={next.href}>
        <span><small>Next collection</small><b>{next.name}</b></span>
        <Arrow />
      </TLink>
    </nav>
  );
}
