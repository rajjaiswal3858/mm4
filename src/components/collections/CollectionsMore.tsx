'use client';

// Collections › closing: collections represented by single pieces, then the appointment invitation.
import { ENQUIRY, PRODUCTS, ROUTES } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';
import { BaseImage } from '../base/Base';

const PIECES = [PRODUCTS.wingConsole, PRODUCTS.butterflyTable, PRODUCTS.angelTable];

export default function CollectionsMore() {
  return (
    <section className="mm-col-more" string="" string-id="collections-more" data-header-color="dark">
      <h2>From Angel and Bagicha</h2>
      <ul>
        {PIECES.map((p) => (
          <li key={p.name}>
            <BaseImage src={p.cardCutout!} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.collection} collection</p>
          </li>
        ))}
      </ul>
      <div className="visit">
        <p>Book an appointment to view our luxury catalogue.</p>
        <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        <BaseButton text="View Furniture" routeurl={ROUTES.furniture} big secondary />
      </div>
    </section>
  );
}
