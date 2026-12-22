import type { Metadata } from 'next';
import { CSSProperties } from 'react';
import ConciergeForm from '@/components/contact/ConciergeForm';
import ConciergeLinks from '@/components/contact/ConciergeLinks';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { CONCIERGE, CONTACT, SOCIAL } from '@/content/marquis';

export const metadata: Metadata = pageMeta(
  'Contact',
  'Contact Marquis Manor — experience our bespoke luxury furniture collections by appointment in New Delhi and Dubai.',
);

const delay = (s: number) => ({ '--l-delay': String(s) }) as CSSProperties;

// Contact: "The Marquis Concierge" — material swatches, title and enquiry form, then offices and links.
// Styles: "Contact › Concierge" in app.css.
export default function ContactPage() {
  return (
    <main className="page mm-concierge">
      <section string="" string-id="concierge" data-header-color="dark">
        <div className="mm-concierge-main">
          <div className="swatches -a-to-top" string="" aria-hidden="true">
            {CONCIERGE.swatches.map((s) => (
              <figure key={s.key} className={`swatch -${s.key}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.image} alt="" width={s.width} height={s.height} />
                <figcaption>{s.label}</figcaption>
              </figure>
            ))}
          </div>
          <div className="intro -a-to-top" string="" style={delay(0.15)}>
            <h1>
              <span>{CONCIERGE.title[0]} </span>
              <span>{CONCIERGE.title[1]}</span>
            </h1>
            <p>{CONCIERGE.subtitle}</p>
          </div>
          <div className="panel -a-to-top" string="" style={delay(0.3)}>
            <ConciergeForm />
          </div>
        </div>

        <div className="mm-concierge-details">
          <div>
            <h2>Write or call</h2>
            <p><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
            <p><a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a></p>
          </div>
          {CONTACT.offices.map((o) => (
            <div key={o.city}>
              <h2>{o.city}</h2>
              <p>{o.address}</p>
            </div>
          ))}
          <div>
            <h2>Follow</h2>
            <p className="social">
              {SOCIAL.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">{s.name}</a>
              ))}
            </p>
          </div>
        </div>

        <ConciergeLinks />
      </section>
      <MainFooter home id="contact" scope="data-v-9ceb913b" />
    </main>
  );
}
