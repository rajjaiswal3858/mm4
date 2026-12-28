'use client';

// Port of MainFooter.vue (scope data-v-a41b36d1).
// Props match the original: `id` → string-id "main-footer-{id}", `home` → "-home" variant.
// `scope` is the page component's scope id (the footer is a single-root child of the page).
import { useEffect } from 'react';
import { CONTACT, ROUTES, SITE, SOCIAL } from '@/content/marquis';
import { markPageHydrated } from '@/lib/stringTune';
import TLink from '../app/TLink';
import { BaseImage, GridRow, sc, Scope } from '../base/Base';

const S = 'data-v-a41b36d1';
const V = { [S]: '' };

export default function MainFooter({ id = 'footer', home = false, scope }: { id?: string; home?: boolean; scope?: Scope }) {
  const sid = `main-footer-${id}`;
  // The footer is the last component of every page: once it mounts, the page has hydrated.
  useEffect(() => markPageHydrated(), []);
  return (
    <footer className={home ? 'page-footer -home' : 'page-footer'} string="progress" string-self-disable="" string-id={sid} string-enter-vp="bottom" string-exit-vp="bottom" data-header-color="dark" {...sc(scope)} {...V}>
      <span className="underlay" {...V} />
      <GridRow scope={S} className="block">
        <span className="-mm no-so-me mm-social" {...V}>
          {SOCIAL.map((s, i) => (
            <span key={s.name} className={i >= 4 ? '-extra' : undefined} {...V}>
              {i > 0 && ' / '}
              <a href={s.href} target="_blank" rel="noopener noreferrer" {...V}>{s.name}</a>
            </span>
          ))}
        </span>
        <span className="-hp independent" {...V}>Bespoke luxury furniture, designed and crafted entirely in-house.</span>
        <span className="-h4 -m-h6 operating" {...V}>
          <span {...V}>Crafted</span>
          <span {...V}>with</span>
          <span {...V}>Devotion.</span>
        </span>
        <nav {...V}>
          <TLink href={ROUTES.collections} className="-h0 -mid-h1 -m-h2 -nl places" string="split" string-split="char" {...V}>Collections</TLink>
          <TLink href={ROUTES.furniture} className="-h0 -mid-h1 -m-h2 -nl objects" string="split" string-split="char" {...V}>Categories</TLink>
          <TLink href={ROUTES.about} className="-h0 -mid-h1 -m-h2 -nl about" string="split" string-split="char" {...V}>About</TLink>
          <TLink href={ROUTES.contact} className="-h0 -mid-h1 -m-h2 -nl contacts" string="split" string-split="char" {...V}>Contact</TLink>
          <TLink href={ROUTES.team} className="-h0 -mid-h1 -m-h2 -nl people" string="split" string-split="char" {...V}>Team</TLink>
        </nav>
        <span className="-m copy" {...V}>
          {'© '}
          <span {...V}>{new Date().getFullYear()}</span>
          {` ${SITE.legalName}`}
        </span>
        <span className="-m expression" {...V}>
          <a href={`mailto:${CONTACT.email}`} {...V}>{CONTACT.email}</a>
          {' / '}
          <a href={`tel:${CONTACT.phone}`} {...V}>{CONTACT.phone}</a>
        </span>
        <TLink href={ROUTES.privacy} className="-m credits" {...V}>Privacy Policy</TLink>
      </GridRow>
      {/* The black band below the card: light header text over it (see lib/headerColor.ts). */}
      <GridRow scope={S} className="after" data-header-color="light" string-id={`${sid}-after`}>
        <TLink href="/" className="-nl" string-copy-from={sid} {...V}>
          <span className="-h5 the" {...V}>{SITE.logo.the}</span>
          <span className="-h5 obsidian" {...V}>{SITE.logo.first}</span>
          <span className="-h5 assembly" {...V}>{SITE.logo.second}</span>
        </TLink>
        <p className="ip-1" string-copy-from={sid} {...V}>
          <TLink href={ROUTES.about} className="" {...V}>{SITE.name}</TLink>
          {' is a distinguished name synonymous with bespoke luxury and iconic craftsmanship. '}
        </p>
        <p className="-m ip-2" string-copy-from={sid} {...V}>
          {' More than a label, Marquis Manor is a movement in luxury design. A personal expression. A curated journey. An ode to craftsmanship. '}
        </p>
        <BaseImage scope={S} src="/images/marquis/figures/monogram.webp" alt="Marquis Manor monogram" string-copy-from={sid} className="" />
      </GridRow>
    </footer>
  );
}
