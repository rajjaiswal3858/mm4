'use client';

// Port of ObjectsWelcome.vue (scope data-v-263c9f6a). Desktop shows blurred + sharp composites;
// below 1024px a single mobile composite is used and the progress starts at 0% instead of -50%.
import { useEffect, useState } from 'react';
import { CUSTOMISATION } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';

const V = { 'data-v-263c9f6a': '' };

function Fig({ cls, src, alt = '' }: { cls: string; src: string; alt?: string }) {
  return (
    <figure className={`-fit ${cls}`} string-copy-from="objects-welcome" {...V} data-v-ec47b9e2="">
      <img string="lazy" string-lazy={src} alt={alt} data-v-ec47b9e2="" />
    </figure>
  );
}

export default function ObjectsWelcome() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => setMobile(window.matchMedia('(max-width: 1023px)').matches), []);
  useStringTune((st) => {
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('screen:mobile', onMobile);
    return () => st.off('screen:mobile', onMobile);
  });

  return (
    <section className="c-welcome" string="progress" string-repeat="" string-id="objects-welcome" string-self-disable="" string-enter-vp="top" string-exit-vp="top" string-offset-top={mobile ? '0%' : '-50%'} data-header-color="dark" data-v-e734a846="" {...V}>
      <div className="sticky-wrapper" {...V}>
        <div className="sticky-holder" {...V}>
          {!mobile && <Fig key="blured" cls="blured" src="/images/marquis/interiors/furniture-hero-blured.webp" />}
          {!mobile && <Fig key="sharp" cls="sharp" src="/images/marquis/interiors/furniture-hero.webp" alt="Mask Collection living room by Marquis Manor" />}
          {mobile && <Fig key="m-sharp" cls="sharp" src="/images/marquis/interiors/furniture-hero-mobile-hq.webp" alt="Living room interior by Marquis Manor" />}
          <span className="title -lrg" string="split" string-split="char[random(0,10)]" string-copy-from="objects-welcome" {...V}>
            Signature{' '}
            <span className="m-break" {...V} />
            Pieces
          </span>
          <div className="-w" string-copy-from="objects-welcome" {...V} data-v-e764b164="">
            <p className="-up -m-mm tt-1 -tac" string="split" string-split="line" {...V}>
              Every piece is meticulously designed and manufactured entirely in-house.
            </p>
            <p className="-up -m-mm tt-2 -tac" string="split" string-split="line" {...V}>
              {CUSTOMISATION}
            </p>
          </div>
          <svg className="objects-welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string-copy-from="objects-welcome" {...V}>
            <linearGradient id="objects-welcome-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
              <stop offset="0" stopColor="#f1eade" {...V} />
              <stop offset=".5" stopColor="#c6a76a" {...V} />
              <stop offset="1" stopColor="#f1eade" {...V} />
            </linearGradient>
            <path fill="none" stroke="url(#objects-welcome-path-gradient)" strokeWidth="1" d="M0,905.7C291,1634.7,657.7-336.8,214,245.7-110,671.2,233,23.1,802,9.8c195.6-4.6,555,182.9,328,583.1-62.6,110.4-140.3-92.5,310-86.1" vectorEffect="non-scaling-stroke" {...V} />
          </svg>
        </div>
      </div>
    </section>
  );
}
