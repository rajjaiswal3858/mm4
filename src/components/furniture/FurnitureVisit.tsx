'use client';

// Furniture › closing invitation.
import { ENQUIRY, ROUTES } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';

export default function FurnitureVisit() {
  return (
    <section className="mm-furn-visit" string="" string-id="furniture-visit" data-header-color="dark">
      <p>Every creation is a personal signature of refinement, crafted with devotion, designed to endure, and destined to inspire.</p>
      <div>
        <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        <BaseButton text="View Collections" routeurl={ROUTES.collections} big secondary />
      </div>
    </section>
  );
}
