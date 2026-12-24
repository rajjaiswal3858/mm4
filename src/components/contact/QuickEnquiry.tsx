'use client';

// Contact › two floating buttons, as on themarquismanor.com/contact: "Quick Enquiry Form" opens a small
// panel (name and phone), "Enquiry Now" opens a WhatsApp chat. Styles: "Contact › Quick enquiry" in app.css.
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CONTACT, SITE } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { sendEnquiry } from '@/lib/enquiry';

export default function QuickEnquiry() {
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  // Placed beside the header: inside the page, its transforms would stop the buttons from staying on screen.
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => setHost(document.getElementById('ImaginePossible')), []);
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    first.current?.focus({ preventScroll: true });
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const toggle = () => { setOpen((v) => !v); setSeen(true); };
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Escape' || !open) return;
    setOpen(false);
    pill.current?.focus();
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    sendEnquiry(Object.fromEntries(new FormData(form)));
    form.reset();
    setOpen(false);
    bus.emit('show-success-modal', true);
    document.documentElement.classList.add('-isolate');
    bus.emit('scroll-stop');
  };

  if (!host) return null;
  return createPortal(
    <div ref={root} className="mm-quick" onKeyDown={onKeyDown}>
      <div id="quick-enquiry" className={open ? 'box -open' : 'box'} role="dialog" aria-label="Quick enquiry">
        <h2>{SITE.name}</h2>
        <p>Leave your name and number, and a designer will be in touch.</p>
        <form onSubmit={onSubmit}>
          <label htmlFor="q-name">Name</label>
          <input ref={first} id="q-name" name="name" type="text" autoComplete="name" minLength={2} required />
          <label htmlFor="q-phone">Phone number</label>
          <input id="q-phone" name="phone" type="tel" autoComplete="tel" minLength={6} required />
          <button type="submit">Submit</button>
        </form>
      </div>
      <button ref={pill} type="button" className="pill" aria-expanded={open} aria-controls="quick-enquiry" onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /></svg>
        Quick Enquiry Form
        {!seen && <span className="badge" aria-hidden="true">1</span>}
      </button>
      <a className="pill -nl" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Enquiry now on WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.3 15.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 0 1 12 3.800ZM8.300 7.300c-.2 0-.5.1-.7.3-.3.300-.9.900-.9 2.200s.9 2.500 1.100 2.700c.1.200 1.800 2.900 4.500 3.900 2.200.9 2.700.7 3.200.7.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.6-.3l-1.600-.8c-.300-.1-.5-.1-.6.1l-.8 1c-.1.200-.3.200-.5.100a6.700 6.700 0 0 1-3.300-2.900c-.200-.300 0-.400.1-.600l.4-.500.200-.400v-.400l-.8-1.800c-.200-.500-.400-.500-.600-.500Z" /></svg>
        Enquiry Now
      </a>
    </div>,
    host,
  );
}
