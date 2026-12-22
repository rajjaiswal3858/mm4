'use client';

// Contact › Concierge enquiry form. Uses the browser's own validation; a valid submit opens the visitor's
// e-mail client with the request (lib/enquiry.ts) and shows the "Thank you" modal, like the home page form.
import { FormEvent } from 'react';
import { CONCIERGE, ROUTES } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { sendEnquiry } from '@/lib/enquiry';
import TLink from '../app/TLink';

export default function ConciergeForm() {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    sendEnquiry(Object.fromEntries(new FormData(form)));
    form.reset();
    bus.emit('show-success-modal', true);
    document.documentElement.classList.add('-isolate');
    bus.emit('scroll-stop');
  };
  const { name, email, phone, city, message } = CONCIERGE.fields;

  return (
    <form className="mm-concierge-form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="c-name">{name}</label>
        <input id="c-name" name="name" type="text" autoComplete="name" minLength={2} required />
      </div>
      <div className="field">
        <label htmlFor="c-email">{email}</label>
        <input id="c-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field">
        <label htmlFor="c-phone">{phone}</label>
        <input id="c-phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="c-city">{city}</label>
        <input id="c-city" name="city" type="text" autoComplete="address-level2" />
      </div>
      <div className="field -full">
        <label htmlFor="c-req">{message}</label>
        <textarea id="c-req" name="message" rows={4} />
      </div>
      <div className="actions -full">
        <button type="submit">{CONCIERGE.submit}</button>
        <p>
          {CONCIERGE.consent} <TLink href={ROUTES.privacy}>Privacy Policy</TLink>.
        </p>
      </div>
    </form>
  );
}
