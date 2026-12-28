'use client';

// Home › Welcome (Welcome.vue, scope data-v-6c6a6d99).
// Hero with split "The Art of Luxury" title, spotlight-lit obsidian stone and an arch clip-path whose
// apex rises with the section's scroll progress (StringTune `object:progress:welcome`).
import { CSSProperties, useRef, useState } from 'react';
import { ENQUIRY, PRODUCTS } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { useStringTune } from '@/lib/stringTune';
import BaseButton from '../base/BaseButton';
import { BaseImage, GridRow } from '../base/Base';

const S = 'data-v-6c6a6d99';
const V = { [S]: '' };
const EPS = 0.001;
const archD = (p: number) => `M 0 1 L 0 0.75 Q 0.5 ${0 - p * 0.75} 1 0.75 L 1 1 Z`;

export default function Welcome({ scope }: { scope: string }) {
  const archPath = useRef<SVGPathElement>(null);
  const [mobile, setMobile] = useState(false);

  useStringTune((st) => {
    let raf = 0;
    let pending: number | null = null;
    let last = 0;
    const flush = () => {
      raf = 0;
      if (pending === null) return;
      const p = pending;
      pending = null;
      if (Math.abs(p - last) < EPS) return;
      archPath.current?.setAttribute('d', archD(p));
      last = p;
    };
    const onProgress = (p: number) => {
      if (!Number.isFinite(p)) return;
      pending = p;
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('object:progress:welcome', onProgress);
    st.on('screen:mobile', onMobile);
    return () => {
      st.off('object:progress:welcome', onProgress);
      st.off('screen:mobile', onMobile);
      if (raf) cancelAnimationFrame(raf);
    };
  });

  return (
    <section className="c-welcome" string="progress" string-id="welcome" string-self-disable="" string-enter-vp="top" data-header-color="light" {...{ [scope]: '' }} {...V}>
      <svg width="0" height="0" {...V}>
        <defs {...V}>
          <clipPath id="arch" clipPathUnits="objectBoundingBox" {...V}>
            <path ref={archPath} d="M 0 1 L 0 0.75 Q 0.5 0 1 0.75 L 1 1 Z" {...V} />
          </clipPath>
        </defs>
      </svg>
      <h1 className="sr-only" {...V}>The Art of Designing &amp; Crafting Luxury Furniture — Marquis Manor</h1>
      <GridRow scope={S}>
        <span className="-lrg title line-1" aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
          The Art
        </span>
        <span className="-lrg title line-2" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]" {...V}>
          of
        </span>
        <span className="-lrg title line-3" aria-hidden="true" string="split" string-copy-from="welcome" string-split="char[random(0,10)]" {...V}>
          Luxury
        </span>
        <p className="-mm line-1-m -a-to-top" style={{ '--l-delay': '0.3' } as CSSProperties} string="" {...V}>
          Designing
          <br {...V} />
          &amp; Crafting
        </p>
        <p className="-mm line-2-m -a-to-top" style={{ '--l-delay': '0.45' } as CSSProperties} string="" {...V}>
          Luxury Furniture
          <br {...V} />
          by Marquis Manor
        </p>
        <div className="cta -a-to-top" style={{ '--l-delay': '0.6' } as CSSProperties} string="" {...V}>
          <span className="cta-label -hp" {...V}>
            <span {...V}>Experience</span>
            <span {...V}>by</span>
            <span {...V}>Appointment /</span>
          </span>
          <BaseButton text={ENQUIRY.open} big onClick={() => bus.emit('toggle-form')} />
        </div>
        <div className="stone" string="spotlight" string-copy-from="welcome" {...V}>
          <img src="/images/home/stone.webp" alt="" {...V} />
          {!mobile && <span className="hover-1" {...V} />}
          {!mobile && <span className="hover-2" {...V} />}
        </div>
        {/* Side pieces are transparent product cut-outs (no room render / card backdrop). */}
        <BaseImage scope={S} fit className="places -cutout" src="/images/marquis/spotlight/princess-chair-cutout.webp" alt="Princess Dining Chair" string-copy-from="welcome" />
        <BaseImage scope={S} fit className="items -cutout" src="/images/marquis/spotlight/penguin-table-cutout.webp" alt="Penguin Center Table" string-copy-from="welcome" />
      </GridRow>
      <svg className="welcome-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" string="cursor" {...V}>
        <linearGradient id="welcome-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#A68773" {...V} />
          <stop offset=".5" stopColor="#9FAF9B" {...V} />
          <stop offset="1" stopColor="#151415" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#welcome-path-gradient)" strokeWidth="1" d="M859,0c513,94.4,377,448.9-79,595.4-424,136.3-685,299.7-263,484.6" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
    </section>
  );
}
