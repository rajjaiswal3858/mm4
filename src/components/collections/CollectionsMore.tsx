'use client';

// Collections › closing: the appointment invitation.
import { ENQUIRY, ROUTES } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';

export default function CollectionsMore() {
  return (
    <section className="mm-col-more" string="" string-id="collections-more" data-header-color="dark">
      <div className="visit">
        <p>Book an appointment to view our luxury catalogue.</p>
        <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        <BaseButton text="View Categories" routeurl={ROUTES.furniture} big secondary />
      </div>
    </section>
  );
}
