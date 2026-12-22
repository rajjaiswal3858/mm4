'use client';

// Ports of PlacesWelcome.vue (data-v-29826783), PlacesFeatures.vue (data-v-8f424a19) and
// PlacesCTA.vue (data-v-1a082d68). Markup mirrors the original server render.
import { CSSProperties } from 'react';
import { CORE_VALUES, ENQUIRY, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import BaseButton from '../base/BaseButton';
import { BaseImage, GridRow } from '../base/Base';
import BaseVideo from './BaseVideo';

const PAGE = 'data-v-e3595c40';

export function PlacesWelcome() {
  const S = 'data-v-29826783';
  const V = { [S]: '' };
  return (
    <section className="c-welcome" string="progress" string-repeat="" string-id="places-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" data-header-color="dark" {...{ [PAGE]: '' }} {...V}>
      <svg className="places-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="places-welcome-path-gradient" x1="0" y1="0" x2="1" y2="0" {...V}>
          <stop offset="0" stopColor="#f1eade" {...V} />
          <stop offset=".5" stopColor="#c6a76a" {...V} />
          <stop offset="1" stopColor="#f1eade" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#places-welcome-path-gradient)" strokeWidth="1" d="M0,1070.2c246-1389.9,431-530.3,403-229.7-63.1,677.8-94-723.7,475-742.8,195.6-6.6,141-314-86,264.2-62.6,159.5,197.7-298.2,648-289.1" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <GridRow scope={S}>
        <span className="title -lrg" style={{ '--dx': '0.25', '--dy': '-1' } as CSSProperties} string="split" string-split="char[random(0,10)]" string-copy-from="places-welcome" {...V}>
          Collections
        </span>
        <BaseVideo scope={S} src="/videos/bar-animation.mp4" string-copy-from="places-welcome" />
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" string-copy-from="places-welcome" {...V}>
          Each collection tells a story, capturing the essence of its inspiration.
        </p>
        <p className="p-1 -m-m" string="split" string-split="line" {...V}>
          Drawn from the enchanting wonders of nature, the majesty of wildlife, the serenity of marine life and the cosmos beyond.
        </p>
      </GridRow>
    </section>
  );
}

function Feature({ n, cls, type, typeCls = '-p-hp -m-hm type', caption, captionCls = '-i -m-m caption', V, extra, children }: { n: string; cls: string; type: string; typeCls?: string; caption: string; captionCls?: string; V: Record<string, string>; extra?: Record<string, string>; children?: React.ReactNode }) {
  return (
    <div className={cls} {...extra} {...V}>
      <span className="number -h5 -m-h6" {...V}>{n}</span>
      <span className={typeCls} {...V}>{type}</span>
      <p className={captionCls} {...V}>{caption}</p>
      {children}
    </div>
  );
}

export function PlacesFeatures() {
  const S = 'data-v-8f424a19';
  const V = { [S]: '' };
  return (
    <section className="c-features" string="" string-repeat="" string-self-disable="" string-id="places-features" string-enter-vp="top" {...{ [PAGE]: '' }} {...V}>
      <div className="figure-map" string="progress" {...V}>
        <BaseImage scope={S} className="" src="/images/home/figure-map.webp" />
      </div>
      <GridRow scope={S}>
        {/* Core values — themarquismanor.com/company */}
        <Feature V={V} n="1" cls="i i-1" type={CORE_VALUES[0].title} caption={CORE_VALUES[0].text} />
        <Feature V={V} n="2" cls="i i-2" type={CORE_VALUES[1].title} caption={CORE_VALUES[1].text} />
        <Feature V={V} n="3" cls="i i-3" typeCls="-p-hp type -m-hm" type={CORE_VALUES[2].title} captionCls="-i caption -m-m" caption={CORE_VALUES[2].text} />
        <Feature V={V} n="4" cls="i i-4" extra={{ 'string-copy-from': 'places-feature-fox' }} type={CORE_VALUES[3].title} caption={CORE_VALUES[3].text} />
        <Feature V={V} n="5" cls="i i-5" type={CORE_VALUES[4].title} caption={CORE_VALUES[4].text}>
          <BaseImage scope={S} className="" src="/images/marquis/figures/egg-table.webp" alt={PRODUCTS.eggTable.name} />
        </Feature>
        <div className="fox" string="progress" string-id="places-feature-fox" {...V}>
          <BaseImage scope={S} fit src="/images/marquis/interiors/bedroom.webp" alt="Bedroom interior by Marquis Manor" />
        </div>
      </GridRow>
      <svg className="places-features-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="places-features-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#f0e9dd" {...V} />
          <stop offset=".25" stopColor="#c6a76a" {...V} />
          <stop offset="0.6" stopColor="#7b513620" {...V} />
          <stop offset="0.7" stopColor="#c6a76a40" {...V} />
          <stop offset="1" stopColor="#f1eade" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#places-features-path-gradient)" strokeWidth="1" d="M847.8,0C1950.8,143.8,308.8,169.4,216.8,422.2c-92,252.7,1165,49.1,464,347.4-701,298.3,613-437.1,338,310.4" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
    </section>
  );
}

export function PlacesCTA() {
  const S = 'data-v-1a082d68';
  const V = { [S]: '' };
  return (
    <section className="c-cta" string="" string-repeat="" string-id="places-cta" string-enter-vp="top" data-header-color="light" {...{ [PAGE]: '' }} {...V}>
      <GridRow scope={S}>
        <BaseImage scope={S} className="" src="/images/marquis/figures/rossie-chair.webp" alt={PRODUCTS.rossieChair.name} string-copy-from="main-footer" />
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" {...V}>
          Book an appointment to view our luxury catalogue.
        </p>
        <div className="cta -a-to-top" string="" {...V}>
          <span className="cta-label -hp" {...V}>
            <span {...V}>Experience</span>
            <span {...V}>by</span>
            <span {...V}>Appointment /</span>
          </span>
          <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        </div>
      </GridRow>
    </section>
  );
}
