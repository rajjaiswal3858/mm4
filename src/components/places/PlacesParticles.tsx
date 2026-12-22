'use client';

// Port of PlacesParticles.vue (scope data-v-c99041da): 800vh scroll section with a sticky WebGL
// particle slideshow of the seven collections. Scroll progress (StringTune "object:progress:places-particles")
// is forwarded to the scatter engine; engine events drive the active place name / meta and header colour.
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { bus } from '@/lib/bus';
import { HOME_COLLECTIONS } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';
import { GridRow } from '../base/Base';
import ImageCircleScatter from './ImageCircleScatter';
import MSwap from './MSwap';

const S = 'data-v-c99041da';
const V = { [S]: '' };
const EPS = 5e-4;
const OFFSETS = [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1];
const rnd = () => OFFSETS[Math.floor(Math.random() * OFFSETS.length)];

type Place = { id?: number; name: string; status: string; caption: string; usage: string; object: string };
// name / mood / short description / made-to-order note / signature line for each collection.
const PLACES: Place[] = HOME_COLLECTIONS.map((c, i) => ({
  id: i + 1,
  name: c.name,
  status: c.mood,
  caption: c.short,
  usage: 'Made to order.',
  object: c.signature,
}));
// Offsets as server-rendered (randomised again on the client after mount, like the original).
const SSR_OFFSETS: [number, number][] = [[-1, -0.5], [-1, -0.5], [0.75, -0.25], [0, -0.25], [-0.75, 0.25], [1, 1], [0.25, -0.25]];
const SRC = HOME_COLLECTIONS.map((c) => c.image);

export default function PlacesParticles() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [mobile, setMobile] = useState(false);
  const [stickActive, setStickActive] = useState(false);
  const flags = useRef({ inView: false, active: false });

  const clamp = (i: number) => Math.max(0, Math.min(PLACES.length - 1, i));
  const shown = activeIndex < 0 ? 0 : clamp(activeIndex);
  const place = PLACES[shown];

  const emitHeader = () => bus.emit('header-dark', !(flags.current.inView && flags.current.active));

  // Progress → engine (deduplicated like the original).
  useStringTune((st) => {
    let started = false;
    let last = 0;
    const onProgress = (v: number) => {
      if (!Number.isFinite(v)) return;
      const p = Math.min(1, Math.max(0, v));
      if (!started) { started = true; last = p; bus.emit('progress-change', last); return; }
      if (Math.abs(p - last) <= EPS) return;
      last = p;
      bus.emit('progress-change', last);
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('screen:mobile', onMobile);
    st.on('object:progress:places-particles', onProgress);
    return () => {
      st.off('screen:mobile', onMobile);
      st.off('object:progress:places-particles', onProgress);
    };
  });

  useEffect(() => {
    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window && sectionRef.current) {
      io = new IntersectionObserver((entries) => {
        flags.current.inView = !!entries[0]?.isIntersecting;
        emitHeader();
      }, { threshold: 0.01 });
      io.observe(sectionRef.current);
    }
    emitHeader();
    // Random char offsets per name (original re-rolls on the client).
    nameRefs.current.forEach((el) => {
      if (!el) return;
      el.style.setProperty('--dx', String(rnd()));
      el.style.setProperty('--dy', String(rnd()));
    });
    return () => io?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Active place name: classList (StringTune owns these split elements' classes).
  useEffect(() => {
    nameRefs.current.forEach((el, i) => el?.classList.toggle('-active', i === shown));
  }, [shown]);

  const handlers = {
    onstart: (e: unknown) => { bus.emit('scatter-animation-start', e); setActiveIndex(-1); },
    onappear: (e: { incomingIndex: number }) => { bus.emit('scatter-animation-appear', e); setActiveIndex(clamp(e.incomingIndex)); },
    onend: (e: unknown) => bus.emit('scatter-animation-end', e),
    onscrolltoauto: () => { flags.current.active = true; setStickActive(true); emitHeader(); },
    onautotoscroll: () => { flags.current.active = false; setStickActive(false); emitHeader(); },
  };

  const options = {
    src: SRC,
    maxParticleCount: mobile ? 3e4 : 26e4,
    dotSizePx: 1,
    cursorRadius: 0.1,
    cursorScatterStrength: 0.05,
    cursorMixStrength: 2,
    particleTension: 10,
    cursorTrailDecay: 0.75,
    effectInfluenceStrength: 2.5,
    effectHighlightStrength: 0.25,
    appearTriggerProgress: 10,
  };

  const key = place.id ?? 'none';
  return (
    <section ref={sectionRef} className="c-particles" string="progress" string-id="places-particles" string-enter-vp="top" string-exit-vp="bottom" data-v-e3595c40="" {...V}>
      <div className={stickActive ? 'stick -active' : 'stick'} {...V}>
        <ImageCircleScatter options={options} handlers={handlers} scope={S} string-copy-from="places-welcome" />
        <div className="path -h3 -m-h6" {...V}>
          <span {...V} />
          {PLACES.map((_, i) => (
            <div key={i} style={{ '--order': String(i) } as CSSProperties} className={shown === i ? '-active i' : 'i'} {...V}>
              <span {...V}>{i + 1}</span>
            </div>
          ))}
        </div>
        <GridRow scope={S} className={stickActive ? '-active' : undefined}>
          <span className="place-name -lrg -m-h1" {...V}>
            {PLACES.map((p, i) => (
              <span
                key={p.name}
                ref={(el) => { nameRefs.current[i] = el; }}
                string="split"
                string-split="char[random(0,10)]"
                style={{ '--dx': String(SSR_OFFSETS[i][0]), '--dy': String(SSR_OFFSETS[i][1]) } as CSSProperties}
                className={i === 0 ? '-active' : ''}
                data-len={p.name.length > 14 ? 'l' : p.name.length > 10 ? 'm' : undefined}
                {...V}
              >
                {p.name}
              </span>
            ))}
          </span>
          <MSwap itemKey={key} text={place.status} className="-m status" style={{ '--t-delay': '0' } as CSSProperties} enterMs={1500} leaveMs={1500} attrs={V} />
          <MSwap itemKey={key} text={place.caption} className="-m caption" style={{ '--t-delay': '1' } as CSSProperties} enterMs={1650} leaveMs={1500} attrs={V} />
          <MSwap itemKey={key} text={place.usage} className="-m usage" style={{ '--t-delay': '2' } as CSSProperties} enterMs={1800} leaveMs={1500} attrs={V} />
          <MSwap itemKey={key} text={place.object} className="-m object" style={{ '--t-delay': '3' } as CSSProperties} enterMs={1950} leaveMs={1500} attrs={V} />
        </GridRow>
      </div>
    </section>
  );
}
