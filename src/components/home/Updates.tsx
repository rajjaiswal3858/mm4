'use client';

// Home › Expertise (Updates.vue, scope data-v-86cabee1).
// Three image columns (prev / current / next) driven by "updates-sequencer", three text slots
// (one on mobile) whose status/title/caption swap with word-split transitions, a numbered nav with
// hover proximity states, and a min-height locked to the tallest item (re-measured on resize).
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { CUSTOMISATION, ENQUIRY } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { useStringTune } from '@/lib/stringTune';
import { KeyedTransition } from '../app/VTransition';
import BaseButton from '../base/BaseButton';
import { BaseIcon, BaseImage, GridRow } from '../base/Base';

const S = 'data-v-86cabee1';
const V = { [S]: '' };

// What Marquis Manor does (themarquismanor.com/company + home FAQ).
const IMG = '/images/marquis/expertise';
const ITEMS = [
  { status: 'Our Expertise', title: 'Bespoke Furniture Design & Manufacturing', description: 'From conceptualization to final flourish, our in-house ateliers produce furniture that embodies distinction, elegance, and personality.', image: `${IMG}/bespoke-design.webp`, isButtonShow: false, buttonContent: '' },
  { status: 'Our Expertise', title: 'Turnkey Luxury Interiors', description: 'We orchestrate seamless transformations — from bare architectural shells to fully realised, sensory-rich environments.', image: `${IMG}/turnkey-interiors.webp`, isButtonShow: false, buttonContent: '' },
  { status: 'Craftsmanship', title: 'Made to Order', description: CUSTOMISATION, image: `${IMG}/craftsmanship.webp`, isButtonShow: false, buttonContent: '' },
  { status: 'Experience Center', title: 'By Appointment Only', description: 'Our exclusive collections and iconic creations are available to experience by appointment only.', image: `${IMG}/experience-center.webp`, isButtonShow: true, buttonContent: ENQUIRY.open },
  { status: 'Membership', title: 'Exclusive Member Perks', description: 'Members avail exclusive discounts across our site and other big brands they shop at. Membership requires a billing of at least 1 Crore with us.', image: `${IMG}/membership.webp`, isButtonShow: false, buttonContent: '' },
];
const N = ITEMS.length;
const mod = (v: number) => ((v % N) + N) % N;
const frames2 = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
const UB = { enter: 900, leave: 900 };

export default function Updates({ scope }: { scope: string }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(1);
  const [hovered, setHovered] = useState<number | null>(null);
  const [minHeight, setMinHeight] = useState(0);
  const [mobile, setMobile] = useState(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  const slots = mobile ? [active] : [mod(active - 1), active, mod(active + 1)];

  const numClass = (i: number) => {
    const isHover = hovered !== null;
    const ref = isHover ? hovered! : active;
    let d = Math.abs(i - ref);
    if (d > N / 2) d = N - d;
    const out: string[] = [];
    if (!isHover && i === active) out.push('-active');
    if (isHover) out.push(d === 0 ? '-state-hover' : d === 1 ? '-state-neighbor' : d === 2 ? '-state-far' : '-state-hidden');
    else if (d === 0) out.push('-state-active-main');
    else if (d === 1) out.push('-state-active-neighbor');
    return out.join(' ');
  };

  // Min-height: render every item, keep the tallest section height.
  useEffect(() => {
    let alive = true;
    let running = false, again = false;
    let raf = 0, debounce = 0;
    const measure = async () => {
      await Promise.resolve(); // like Vue's nextTick: never flush synchronously inside the effect
      if (!alive || !root.current) return;
      const keep = activeRef.current;
      flushSync(() => setMinHeight(0));
      let max = 0;
      for (let i = 0; i < N; i++) {
        flushSync(() => setActive(i));
        await frames2();
        if (!alive || !root.current) return;
        max = Math.max(max, root.current.offsetHeight);
      }
      flushSync(() => setActive(keep));
      setMinHeight(max);
    };
    const run = async () => {
      if (running) { again = true; return; }
      running = true;
      do { again = false; await measure(); } while (again && alive);
      running = false;
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; run(); }); };

    setMobile(window.matchMedia('(max-width: 1023px)').matches);
    let ro: ResizeObserver | null = null;
    run().then(() => {
      if (!alive || !root.current || typeof ResizeObserver === 'undefined') return;
      let lastW = root.current.clientWidth;
      ro = new ResizeObserver(([entry]) => {
        const w = entry.contentRect.width;
        if (Math.abs(w - lastW) < 2) return;
        lastW = w;
        if (debounce) clearTimeout(debounce);
        debounce = window.setTimeout(schedule, 150);
      });
      ro.observe(root.current);
    });
    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      if (debounce) clearTimeout(debounce);
      ro?.disconnect();
    };
  }, []);

  useStringTune((st) => {
    const onActive = (e: { step?: number }) => {
      const s = Number(e?.step);
      if (Number.isFinite(s)) setActive(mod(s));
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('sequence:active:updates-sequencer', onActive);
    st.on('screen:mobile', onMobile);
    return () => {
      st.off('sequence:active:updates-sequencer', onActive);
      st.off('screen:mobile', onMobile);
    };
  });

  return (
    <section ref={root} className="c-updates" style={minHeight ? { minHeight: `${minHeight}px` } : undefined} {...{ [scope]: '' }} {...V}>
      <GridRow scope={S} className="figure-holder" string-copy-from="connection-figure-w" string="sequence" string-entering-duration="updates-sequencer[50]" string-leaving-duration="updates-sequencer[1500]" string-active-step="updates-sequencer[1]">
        <span className="title -lrg" string="split|parallax" string-split="char[random(0,10)]" string-parallax="0.05" {...V}>
          Expertise
        </span>
        <span className="subtitle -h5 -m-h6" string="parallax" string-parallax="0.1" {...V}>
          Elevating Everyday Living
        </span>
        {[1, 0, 4].map((offset, col) => (
          <div key={`col-${col}`} className={`figure-sequence f-s-${col + 1}`} string-sequence-trigger={offset === 1 ? 'updates-sequencer[prev|loop]' : offset === 4 ? 'updates-sequencer[next|loop]' : ''} {...V}>
            {ITEMS.map((item, i) => (
              <BaseImage key={i} scope={S} fit src={item.image} alt={item.title} string="sequence" string-sequence={`updates-sequencer[${(i + offset) % N}]`} />
            ))}
            {offset === 1 && !mobile && (
              <div className="prev-icon arrow" {...V}>
                <BaseIcon scope={S} src="icon-50_arrow-left" />
              </div>
            )}
            {offset === 4 && !mobile && (
              <div className="next-icon arrow" {...V}>
                <BaseIcon scope={S} src="icon-50_arrow-right" />
              </div>
            )}
          </div>
        ))}
        {slots.map((itemIndex, slot) => {
          const n = slot + (mobile ? 2 : 1);
          return (
            <Slot key={`text-${slot}`} n={n} itemIndex={itemIndex} />
          );
        })}
        <nav className="sequence-nav -hm" onMouseLeave={() => setHovered(null)} {...V}>
          {ITEMS.map((_, i) => (
            <span key={i} className={['num', numClass(i)].filter(Boolean).join(' ')} string="sequence" string-sequence-trigger={`updates-sequencer[${i}]`} onMouseEnter={() => setHovered(i)} {...V}>
              <span {...V}>{i + 1}</span>
            </span>
          ))}
        </nav>
      </GridRow>
    </section>
  );
}

function Slot({ n, itemIndex }: { n: number; itemIndex: number }) {
  // Only the current item's text is rendered; a new key remounts the span, which replays a CSS
  // fade-up (app.css › .u-fade). No outgoing copy lingers, so texts can never overlap or go missing.
  const text = (field: 'status' | 'title' | 'description', delay: number) => (
    <span key={`${field}-${itemIndex}`} className="u-fade" style={{ '--t-delay': String(delay) } as CSSProperties} {...V}>
      {ITEMS[itemIndex][field]}
    </span>
  );
  return (
    <>
      <span className={`update-status u-s-${n} -hm -m-hp`} {...V}>
        {text('status', 1)}
      </span>
      <span className={`update-title u-t-${n} -m -up -m-h6`} {...V}>
        {text('title', 2)}
      </span>
      <p className={`update-caption u-c-${n} -mm -m-m`} {...V}>
        {text('description', 3)}
      </p>
      <div className={`update-button u-b-${n}`} {...V}>
        <KeyedTransition
          tkey={`button-${itemIndex}`}
          name="-t-ub"
          duration={UB}
          render={(k) => {
            const item = ITEMS[Number(String(k).split('-')[1])];
            return item.isButtonShow ? (
              <div {...V}>
                <BaseButton text={item.buttonContent} onClick={() => bus.emit('toggle-form')} />
              </div>
            ) : null;
          }}
        />
      </div>
    </>
  );
}
