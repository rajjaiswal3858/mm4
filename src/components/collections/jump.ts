import { MouseEvent } from 'react';

/** Smooth-scroll an in-page link to its section and move keyboard focus there. */
export function jump(e: MouseEvent<HTMLAnchorElement>) {
  const el = document.querySelector<HTMLElement>(e.currentTarget.hash);
  if (!el) return;
  e.preventDefault();
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.ceil(el.getBoundingClientRect().top + window.scrollY), behavior: calm ? 'auto' : 'smooth' });
  el.focus({ preventScroll: true });
}

export const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');
