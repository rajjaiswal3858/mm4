'use client';

// Home › "The Atelier" (Connection.vue, scope data-v-f3038ea5) — renders two root nodes like the
// original fragment: the pinned progress figure (exposes --connection-progress) and the text wrapper.
import { useLayoutEffect, useRef } from 'react';
import { PRODUCTS } from '@/content/marquis';
import { BaseImage, GridRow } from '../base/Base';

const S = 'data-v-f3038ea5';
const V = { [S]: '' };

export default function Connection() {
  const figure = useRef<HTMLDivElement>(null);

  // The original binds string-offset-top to "-25%" below 1024px (set on mount, before StringTune
  // registers the element).
  useLayoutEffect(() => {
    const mobile = window.matchMedia('(max-width: 1023px)').matches;
    figure.current?.setAttribute('string-offset-top', mobile ? '-25%' : '0%');
  }, []);

  return (
    <>
      <div ref={figure} className="connection-figure" string="progress" string-key="--connection-progress" string-self-disable="" string-id="connection-figure" string-exit-el="top" string-offset-top="0%" string-easing="cubic-bezier(0.5,.5,0.4,0.8)" {...V}>
        <div className="-w" data-header-color="light" string="" string-repeat="" string-id="connection-bg" string-enter-vp="top" {...V}>
          <BaseImage scope={S} fit src="/images/marquis/expertise/turnkey-interiors.webp" alt="Living room furnished by Marquis Manor" string="progress" />
          <svg className="connection-path" viewBox="0 0 1420 1080" preserveAspectRatio="none" {...V}>
            <linearGradient id="connection-path-gradient" x1="0" y1="0" x2="1" y2="1" {...V}>
              <stop offset="0" stopColor="#7b513660" {...V} />
              <stop offset=".5" stopColor="#f1eade00" {...V} />
              <stop offset="1" stopColor="#7b5136" {...V} />
            </linearGradient>
            <path fill="none" stroke="url(#connection-path-gradient)" strokeWidth="1" d="M1420.1,454.2c-14-241-309-11-450,198-141,209-573-160-591-99-18,61,546-89,783-218,156.3-85.1,232,61,23,61S476.1,58.2,206.1,267.2C57.9,381.9-10.7,586.2.1,880.2" vectorEffect="non-scaling-stroke" {...V} />
          </svg>
        </div>
      </div>
      <div className="s-wrapper" {...V}>
        <section className="c-connection" {...V}>
          <GridRow scope={S} className="figure-holder">
            <span className="title -lrg" string="split|parallax" string-split="char[random(0,10)]" string-parallax="-0.1" {...V}>
              Atelier
            </span>
            <span className="article -h2 -m-h4 -a-to-bottom" string="parallax" string-parallax="-0.1" {...V}>
              The
            </span>
            <span className="label -hp" {...V}>
              <span {...V}>Designed</span>
              <span {...V}>&amp; Made</span>
              <span {...V}>In-House.</span>
            </span>
          </GridRow>
          <GridRow scope={S} data-header-color="dark" data-header-debug="true" string="" string-repeat="" string-self-disable="" string-id="connection-description-w" string-enter-vp="top">
            <p className="caption c-1 -h4 -m-h5" string="split" string-split="line" {...V}>
              <span className="indent" {...V} />
              All pieces of furniture are carefully crafted by master artisans who flawlessly combine old knowledge with modern technological skills.{' '}
            </p>
            <p className="caption c-2 -h4 -m-h5" string="split" string-split="line" {...V}>
              {' Only the best materials are chosen — the best woods, the best metals, the richest fabrics — for their beauty, durability, and permanence. '}
            </p>
            <BaseImage scope={S} src="/images/marquis/figures/rossie-chair.webp" alt={PRODUCTS.rossieChair.name} className="" />
          </GridRow>
        </section>
      </div>
    </>
  );
}
