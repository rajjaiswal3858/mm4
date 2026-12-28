'use client';

// Ports of PeopleWelcome.vue (data-v-2c3bce60), PeopleAbout.vue (data-v-24d6f4e3) and PeopleCTA.vue (data-v-599117dc).
import { CSSProperties, useState } from 'react';
import { ENQUIRY, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { useStringTune } from '@/lib/stringTune';
import BaseButton from '../base/BaseButton';

const openForm = () => bus.emit('toggle-form');

export function PeopleWelcome() {
  return (
    <section className="c-welcome" string="progress" string-repeat="" string-id="people-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" data-header-color="dark" data-v-59f76b32="" data-v-2c3bce60="">
      <div className="figure-sculpture" string-copy-from="people-welcome" data-v-2c3bce60="">
        <figure className="-fit" data-v-2c3bce60="" data-v-ec47b9e2="">
          <img string="lazy" string-lazy="/images/marquis/studio/designer.webp" alt="A Marquis Manor designer sketching furniture" data-v-ec47b9e2="" />
        </figure>
      </div>
      <div className="-w" data-v-2c3bce60="" data-v-e764b164="">
        <span className="-lrg tt-red" style={{ '--dx': '-0.25', '--dy': '1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" string-copy-from="people-welcome" data-v-2c3bce60="">
          Team
        </span>
        <p className="-up -m-mm tt-1 -tac" string="split" string-split="line" string-copy-from="people-welcome" data-v-2c3bce60="">
          Meet the creative minds that shape Marquis Manor’s legacy.
        </p>
        <p className="-up -m-mm tt-2 -tac" string="split" string-split="line" string-copy-from="people-welcome" data-v-2c3bce60="">
          At Marquis Manor, luxury is never incidental — it’s a deliberate art form.
        </p>
        <div className="cta -a-to-top" string="" string-copy-from="people-welcome" data-v-2c3bce60="">
          <BaseButton text="Contact Our Studio" big onClick={openForm} />
        </div>
      </div>
      <svg className="people-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome" data-v-2c3bce60="">
        <linearGradient id="people-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1" data-v-2c3bce60="">
          <stop offset="0" stopColor="#f0e9dd" data-v-2c3bce60="" />
          <stop offset=".3" stopColor="#c6a76a" data-v-2c3bce60="" />
          <stop offset="0.6" stopColor="#f1eade" data-v-2c3bce60="" />
        </linearGradient>
        <path fill="none" stroke="url(#people-welcome-path-gradient)" strokeWidth="1" d="M958.7,0c445.2,409.9-349.8,259.6-441.8,512.4-92,252.7,638,77.4-63,375.7-701,298.3,950.8-555.6,675.8,191.9" vectorEffect="non-scaling-stroke" data-v-2c3bce60="" />
      </svg>
    </section>
  );
}

export function PeopleAbout() {
  // The spotlight hover layers are only rendered on desktop (removed on `screen:mobile`).
  const [mobile, setMobile] = useState(false);
  useStringTune((st) => {
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('screen:mobile', onMobile);
    return () => st.off('screen:mobile', onMobile);
  });

  return (
    <section className="c-about" string="" string-repeat="" string-id="people-about" string-enter-vp="top" data-header-color="light" data-v-59f76b32="" data-v-24d6f4e3="">
      <span className="underlay" data-v-24d6f4e3="" />
      <div className="-w" string="progress" data-v-24d6f4e3="" data-v-e764b164="">
        <div className="stone mm-spotlight -moon-chair" string="spotlight" data-v-24d6f4e3="">
          <img src="/images/marquis/spotlight/moon-chair.webp" alt="Moon High Back Chair" data-v-24d6f4e3="" />
          {!mobile && <span className="hover-1" data-v-24d6f4e3="" />}
          {!mobile && <span className="hover-2" data-v-24d6f4e3="" />}
        </div>
        <p className="subtitle -p-h6 -m-m" string="split|parallax" string-split="line" string-parallax="0.1" data-v-24d6f4e3="">
          Every design is born and nurtured within our studio walls — from material selection to finish.
        </p>
      </div>
      <svg className="people-about-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome" data-v-24d6f4e3="">
        <linearGradient id="people-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1" data-v-24d6f4e3="">
          <stop offset="0" stopColor="#f1eade" data-v-24d6f4e3="" />
          <stop offset=".5" stopColor="#7b5136" data-v-24d6f4e3="" />
          <stop offset="1" stopColor="#151415" data-v-24d6f4e3="" />
        </linearGradient>
        <path fill="none" stroke="url(#people-welcome-path-gradient)" strokeWidth="1" d="M20,1057.5c378.7,164.8-183-634.6,410.8-288.6C1024.7,1114.8-104.6,113.8,497.1,477.1c601.7,363.4,1132.3-281.5,206.4-252.8C-222.4,253,625.6,440.3,1420,.1" vectorEffect="non-scaling-stroke" data-v-24d6f4e3="" />
      </svg>
    </section>
  );
}

export function PeopleCTA() {
  return (
    <section className="c-cta" string="" string-repeat="" string-id="places-cta" string-enter-vp="top" data-v-59f76b32="" data-v-599117dc="">
      <div className="-w" data-v-599117dc="" data-v-e764b164="">
        <figure className="" string-copy-from="main-footer" data-v-599117dc="" data-v-ec47b9e2="">
          <img string="lazy" string-lazy="/images/marquis/figures/monogram.webp" alt="Marquis Manor monogram" data-v-ec47b9e2="" />
        </figure>
        <p className="-h4 -m-h6 subtitle" string="split" string-split="line" data-v-599117dc="">
          We don’t just design spaces — we curate experiences.
        </p>
        <div className="cta -a-to-top" string="" data-v-599117dc="">
          <span className="cta-label -hp" data-v-599117dc="">
            <span data-v-599117dc="">Imagination,</span>
            <span data-v-599117dc="">Innovation,</span>
            <span data-v-599117dc="">Intention /</span>
          </span>
          <BaseButton text={ENQUIRY.open} big onClick={openForm} />
        </div>
      </div>
    </section>
  );
}
