'use client';

// Contact › closing link bar. "Private Reserve" opens the appointment form; the rest are pages.
import { Fragment } from 'react';
import { CONCIERGE } from '@/content/marquis';
import { bus } from '@/lib/bus';
import TLink from '../app/TLink';

export default function ConciergeLinks() {
  return (
    <nav className="mm-concierge-links" aria-label="Explore Marquis Manor">
      {CONCIERGE.links.map((l, i) => (
        <Fragment key={l.label}>
          {i > 0 && <span className="star" aria-hidden="true">✦</span>}
          {l.href ? (
            <TLink href={l.href}>{l.label}</TLink>
          ) : (
            <button type="button" onClick={() => bus.emit('toggle-form')}>{l.label}</button>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
