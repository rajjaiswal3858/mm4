import { MouseEvent } from 'react';
import { glideTo } from '@/lib/glide';

/** Smooth-scroll an in-page link to its section and move keyboard focus there. */
export function jump(e: MouseEvent<HTMLAnchorElement>) {
  const el = document.querySelector<HTMLElement>(e.currentTarget.hash);
  if (!el) return;
  e.preventDefault();
  glideTo(el);
  el.focus({ preventScroll: true });
}

export const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-');
