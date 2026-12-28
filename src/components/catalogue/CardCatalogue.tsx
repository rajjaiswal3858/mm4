'use client';

// The Collections and Categories pages: one rounded square card per entry, a piece of furniture standing on it.
// Pointing at a card raises its story; a click opens its page. Styles: "Collections catalogue" in app.css.
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { ENQUIRY, SITE } from '@/content/marquis';
import { bus } from '@/lib/bus';
import TLink from '../app/TLink';
import BaseButton from '../base/BaseButton';
import ProductCodeSearch from './ProductCodeSearch';

export type Card = { id: string; name: string; mood: string; short: string; story: string; cover: string; alt: string; href: string; label: string };
type Props = { id: string; title: string[]; count: string; noun: string; cards: Card[]; other: { text: string; href: string } };

const PER_PAGE = 8; // two rows of four
const two = (n: number) => String(n).padStart(2, '0');

export default function CardCatalogue({ id, title, count, noun, cards, other }: Props) {
  const [page, setPage] = useState(1);
  const list = useRef<HTMLUListElement>(null);
  const total = cards.length;
  const pages = Math.ceil(total / PER_PAGE);

  // The counter turns when the first card of a page climbs past the lower part of the screen.
  useEffect(() => {
    const firsts = Array.from(list.current!.children).filter((_, i) => i && i % PER_PAGE === 0 && i < total);
    const passed = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) passed.add(e.target);
        else passed.delete(e.target);
      }
      setPage(1 + passed.size);
    }, { rootMargin: '0px 0px -35% 0px' });
    firsts.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [total]);

  return (
    <section id={id} tabIndex={-1} className="mm-cat" string="" string-id={id} data-header-color="light">
      <svg className="line" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 520C190 300 400 250 640 330S1130 560 1330 450 1540 250 1600 170" />
      </svg>
      <div className="head">
        <h1 aria-label={title.join(' ')}>
          {title.map((t) => <span key={t} className="-lrg" aria-hidden="true" string="split" string-split="char[random(0,10)]">{t}</span>)}
        </h1>
        <p>
          01 — {two(total)} / {count}
          <br />
          {SITE.motto}
        </p>
      </div>
      <ProductCodeSearch />
      <ul ref={list}>
        {cards.map((item, i) => (
          <li key={item.id} className="mm-ticket card -a-to-top" style={{ '--l-delay': String((i % 4) * 0.1) } as CSSProperties} string="">
            {/* Link target: sits above the card so the furniture clears the fixed header. */}
            <span id={item.id} tabIndex={-1} className="target" />
            <div className="stand"><img src={item.cover} alt={item.alt} loading={i < 4 ? 'eager' : 'lazy'} decoding="async" /></div>
            <div className="info">
              <p className="no">N° {two(i + 1)}</p>
              <h2>{item.name}</h2>
              <p className="mood">{item.mood}</p>
              <div className="less"><p>{item.short}</p></div>
              <div className="more"><p>{item.story}</p></div>
            </div>
            <span className="dot" aria-hidden="true" />
            <TLink className="-nl cover" href={item.href} aria-label={item.label} />
          </li>
        ))}
      </ul>
      <div className="visit">
        <p>Book an appointment to view our luxury catalogue.</p>
        <div>
          <BaseButton text={ENQUIRY.open} big reverse onClick={() => bus.emit('toggle-form')} />
          <TLink href={other.href}>{other.text}</TLink>
        </div>
      </div>
      <div className="strip" aria-hidden="true">
        <span>{SITE.name} — {SITE.logo.tagline}</span>
        <span>{page < pages ? `Scroll to explore more ${noun}` : 'Experience by appointment'}</span>
        {pages > 1 && <span className="count">Page {two(page)} / {two(pages)}</span>}
      </div>
    </section>
  );
}
