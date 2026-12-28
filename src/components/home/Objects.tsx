'use client';

// Home › Signature Pieces (Objects.vue, scope data-v-99613b87).
// Seven featured pieces arranged as a rotating card stack. Scroll progress of `sticky-container-2` is cut
// into 7 slices (1/8 each, last one open-ended): the slice index rotates the stack order and picks
// the label, the in-slice progress is exposed as --local-progress, and the butterfly path gradient
// rotates with overall progress.
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { CUSTOMISATION, PRODUCTS, ROUTES } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';
import { KeyedTransition } from '../app/VTransition';
import BaseButton from '../base/BaseButton';
import { GridContent, GridRow } from '../base/Base';

const S = 'data-v-99613b87';
const V = { [S]: '' };
// Left to right in the intro row. The card whose rotated order is 0 is on top of the stack: at slice i
// that is PIECES[(MID + i) % COUNT], so the stack opens on the middle piece and NAMES[i] labels it.
const PIECES = [
  PRODUCTS.butterflyTable, PRODUCTS.earthSofa, PRODUCTS.angelTable, PRODUCTS.eggTable,
  PRODUCTS.wingConsole, PRODUCTS.rossieChair, PRODUCTS.crocodileSofa,
];
const COUNT = PIECES.length;
const MID = Math.floor(COUNT / 2);
const BASE_ORDER = PIECES.map((_, i) => i - MID);
const NAMES = PIECES.map((_, i) => PIECES[(MID + i) % COUNT].name);
const SLICE = 1 / (COUNT + 1);
// Only two cards peek out behind the active one and one waits under it; the rest sit on those spots.
const stackSpot = (o: number) => Math.max(-2, Math.min(1, o));
const EPS = 0.001;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const rotate = (arr: number[], by: number) => {
  const n = arr.length;
  const k = ((by % n) + n) % n;
  return arr.slice(n - k).concat(arr.slice(0, n - k));
};
const slice = (p: number) => {
  const v = clamp(p, 0, 1);
  const last = COUNT - 1;
  const index = clamp(Math.floor(v / SLICE), 0, last);
  const from = index * SLICE;
  const to = index === last ? 1 : from + SLICE;
  return { index, local: clamp((v - from) / Math.max(to - from, Number.EPSILON), 0, 1) };
};

// Intro row. `l`, `r`, `b`: the product's visible left, right and bottom inside its 3:4 cut-out frame
// (fractions). `w`: its drawn width in row units. The row is laid out on these outlines, not on the
// frames, so the gaps are equal and every piece stands on the same floor line.
const ROW_GAP = 0.3;
const ROW_FLOOR = 0.36;
const ROW = [
  { l: 0.158, r: 0.875, b: 0.665, w: 0.95 }, // Butterfly Center Table
  { l: 0.166, r: 0.83, b: 0.659, w: 1 }, // Earth Sofa
  { l: 0.14, r: 0.86, b: 0.619, w: 1.05 }, // Angel Center Table
  { l: 0.147, r: 0.863, b: 0.668, w: 1.05 }, // Egg Center Table
  { l: 0.14, r: 0.86, b: 0.618, w: 1.05 }, // Wing Console
  { l: 0.3, r: 0.724, b: 0.787, w: 0.52 }, // Rossie Chair
  { l: 0.14, r: 0.86, b: 0.626, w: 1.05 }, // Crocodile Sofa
];
const ROW_SPAN = ROW.reduce((sum, p) => sum + p.w, ROW_GAP * (ROW.length - 1));
const ROW_LAYOUT = ROW.map((p, i) => {
  const scale = p.w / (p.r - p.l);
  const left = ROW.slice(0, i).reduce((sum, q) => sum + q.w + ROW_GAP, -ROW_SPAN / 2);
  return {
    '--row-px': (left + p.w / 2 - ((p.l + p.r) / 2 - 0.5) * scale).toFixed(4),
    '--row-ps': scale.toFixed(4),
    '--row-py': `${((0.5 - p.b + ROW_FLOOR / ((4 / 3) * scale)) * 100).toFixed(2)}%`,
  };
});

// Scroll ranges in which each piece of the intro row fades in (staggered, like the original four).
const PARTS = ['0.30-0.70', '0.10-0.50', '0.25-0.65', '0.20-0.60', '0.35-0.75', '0.40-0.80', '0.15-0.55'];
const OBJECTS = PIECES.map((p, i) => ({
  order: i, src: p.card, cutout: p.cardCutout, alt: p.name, part: PARTS[i], trimmed: p.trimmed, offset: i === COUNT - 1,
}));

export default function Objects({ scope }: { scope: string }) {
  const root = useRef<HTMLElement>(null);
  const gradient = useRef<SVGLinearGradientElement>(null);
  const [cards, setCards] = useState(false);
  const [index, setIndex] = useState(0);
  const [mobile, setMobile] = useState(false);
  const indexRef = useRef(0);
  const order = rotate(BASE_ORDER, index);

  useEffect(() => {
    root.current?.style.setProperty('--local-progress', '0');
  }, []);

  // Fit the intro row between the two title words, which drift apart with scroll (on phones the words
  // are stacked, so the row uses the screen width). The words move linearly with the section's progress,
  // so their edges are measured once at progress 0 and 1 and interpolated: no layout reads, no easing and
  // no lag while scrolling, which keeps the row locked to the words.
  useStringTune((st) => {
    let progress = 0;
    let edges: { l0: number; l1: number; r0: number; r1: number; vw: number; card: number } | null = null;

    const measure = () => {
      const el = root.current;
      const title = el?.querySelector<HTMLElement>('.sticky-container-1 .title');
      const card = el?.querySelector<HTMLElement>('.object-wrapper');
      const l = title?.querySelector<HTMLElement>('.mover-l > span');
      const r = title?.querySelector<HTMLElement>('.mover-r > span');
      if (!title || !card?.offsetWidth || !l || !r) return;
      const words = [l, r];
      words.forEach((w) => { w.style.transition = 'none'; w.style.transform = 'none'; });
      const at = (p: string) => {
        title.style.setProperty('--progress', p);
        return [l.getBoundingClientRect().right, r.getBoundingClientRect().left];
      };
      const [l0, r0] = at('0');
      const [l1, r1] = at('1');
      title.style.removeProperty('--progress');
      words.forEach((w) => { w.style.removeProperty('transform'); });
      void l.offsetWidth; // apply the restored transform before its transition comes back
      words.forEach((w) => { w.style.removeProperty('transition'); });
      edges = { l0, l1, r0, r1, vw: document.documentElement.clientWidth, card: card.offsetWidth };
    };
    const place = () => {
      const el = root.current;
      if (!el || !edges) return;
      const { l0, l1, r0, r1, vw, card } = edges;
      const wide = vw >= 1024;
      const from = wide ? l0 + (l1 - l0) * progress + vw * 0.025 : vw * 0.05;
      const to = wide ? r0 + (r1 - r0) * progress - vw * 0.025 : vw * 0.95;
      const unit = Math.max(0, Math.min(to - from, wide ? vw * 0.58 : vw)) / ROW_SPAN;
      el.style.setProperty('--row-x', String((from + to) / 2 - vw / 2));
      el.style.setProperty('--row-u', String(unit));
      el.style.setProperty('--row-k', String(unit / card));
    };
    const onProgress = (v: number) => {
      const p = Number(v);
      if (!Number.isFinite(p)) return;
      progress = clamp(p, 0, 1);
      place();
    };
    const refit = () => { measure(); place(); };
    refit();
    document.fonts?.ready.then(refit);
    st.on('object:progress:sticky-container-1', onProgress);
    window.addEventListener('resize', refit);
    return () => {
      st.off('object:progress:sticky-container-1', onProgress);
      window.removeEventListener('resize', refit);
    };
  });

  // The row follows the scroll without easing; only the way back from the card stack is animated.
  const wasCards = useRef(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (cards) { wasCards.current = true; return; }
    if (!wasCards.current) return;
    wasCards.current = false;
    el.setAttribute('data-row-return', '');
    const t = window.setTimeout(() => el.removeAttribute('data-row-return'), 900);
    return () => { clearTimeout(t); el.removeAttribute('data-row-return'); };
  }, [cards]);

  useStringTune((st) => {
    let raf = 0;
    let pending: number | null = null;
    let lastLocal = -1, lastProgress = -1;
    const update = (p: number) => {
      const { index: i, local } = slice(p);
      if (indexRef.current !== i) { indexRef.current = i; setIndex(i); }
      if (Math.abs(local - lastLocal) >= EPS) {
        root.current?.style.setProperty('--local-progress', String(local));
        lastLocal = local;
      }
      if (Math.abs(p - lastProgress) >= EPS) {
        gradient.current?.setAttribute('gradientTransform', `rotate(${p * 360} 0.5 0.5)`);
        lastProgress = p;
      }
    };
    const flush = () => { raf = 0; if (pending === null) return; const p = pending; pending = null; update(p); };
    const onProgress = (v: number) => {
      const p = Number(v);
      if (!Number.isFinite(p)) return;
      pending = clamp(p, 0, 1);
      if (!raf) raf = requestAnimationFrame(flush);
    };
    const onInview = (e: { direction?: string }) => {
      if (e.direction === 'enter-top') setCards(true);
      if (e.direction === 'exit-top') setCards(false);
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    update(0);
    st.on('object:inview:sticky-container-2', onInview);
    st.on('object:progress:sticky-container-2', onProgress);
    st.on('screen:mobile', onMobile);
    return () => {
      st.off('object:inview:sticky-container-2', onInview);
      st.off('object:progress:sticky-container-2', onProgress);
      st.off('screen:mobile', onMobile);
      if (raf) cancelAnimationFrame(raf);
    };
  });

  return (
    <section ref={root} className={cards ? 'c-objects -white' : 'c-objects'} data-header-color="dark" data-header-debug="true" string="" string-repeat="" string-id="objects-section" string-enter-vp="top" {...{ [scope]: '' }} {...V}>
      <GridRow scope={S}>
        <GridContent scope={S} className={cards ? 'sequence -sequence-cards' : 'sequence'} cols="12" mcols="6">
          <svg className="objects-butterfly-path" viewBox="0 0 1000 1000" preserveAspectRatio="none" {...V}>
            <linearGradient ref={gradient} id="objects-butterfly-path-gradient" x1="0" y1="0.5" x2="1" y2="0.5" {...V}>
              <stop offset="0" stopColor="#C6A76A00" {...V} />
              <stop offset="0.5" stopColor="#9C7A6B80" {...V} />
              <stop offset="1" stopColor="#8C949000" {...V} />
            </linearGradient>
            <path fill="none" stroke="url(#objects-butterfly-path-gradient)" strokeWidth="1" d="M451.129758,533.214296 C158.926526,219.871459 -342.263484,1069.71273 346.163548,682.370112 C1034.59058,295.02749 858.701256,36.028244 251.599395,377.121001 C-355.502465,718.213757 1249.25121,214.090225 912.602823,526.276816 C575.954439,838.463407 -299.709615,26.7782709 408.575889,409.495906 C1116.86139,792.213542 160.817809,1171.46244 244.979905,660.401426 C329.142001,149.340414 921.113597,-105.033845 719.691951,273.058804 C518.270306,651.151453 -32.0930627,1155.27498 128.665997,653.463946 C289.425057,151.652907 801.962764,230.277678 961.776182,624.55778 C1121.5896,1018.83788 743.33299,846.557134 451.129758,533.214296 Z" vectorEffect="non-scaling-stroke" {...V} />
          </svg>
          {OBJECTS.map((o) => {
            const so = stackSpot(order[o.order]);
            const cls = ['object-wrapper', so === 0 && '-active', so === 1 && '-under'].filter(Boolean).join(' ');
            const holder = (
              <div className="object-holder" string-copy-from="connection-figure" {...V}>
                {/* Card shot and its transparent cut-out in one figure: the intro row shows the cut-out,
                    the card stack (-white) cross-fades to the white card (app.css). */}
                <figure className={o.trimmed ? '-dual -trimmed' : '-dual'} data-v-ec47b9e2="" {...V}>
                  <img string="lazy" string-lazy={o.src} alt={o.alt} className="card" data-v-ec47b9e2="" {...V} />
                  {o.cutout && <img string="lazy" string-lazy={o.cutout} alt="" aria-hidden="true" className="cutout" data-v-ec47b9e2="" {...V} />}
                </figure>
              </div>
            );
            return (
              <div
                key={o.order}
                className={cls}
                style={{ '--order': String(o.order - MID), '--sequence-order': so, ...ROW_LAYOUT[o.order] } as CSSProperties}
                {...(o.offset ? { 'data-offset': so } : {})}
                string="progress-part"
                string-part-of={`sticky-container-1[${o.part}]`}
                {...V}
              >
                {holder}
              </div>
            );
          })}
        </GridContent>
        <div className="sticky-container-1" string="progress" string-id="sticky-container-1" string-enter-vp="top" string-exit-vp="bottom" string-offset-bottom="50%" {...V}>
          <span className={cards ? 'title -lrg -hidden' : 'title -lrg'} {...V}>
            <span className="mover mover-l" style={{ '--direction': '-1' } as CSSProperties} {...V}>
              <span style={{ '--dx': '-0.25', '--dy': '1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
                Signature
              </span>
            </span>
            <span className="mover mover-r" style={{ '--direction': '1' } as CSSProperties} {...V}>
              <span style={{ '--dx': '0.25', '--dy': '-1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
                Pieces
              </span>
            </span>
          </span>
        </div>
        <div className="sticky-container-2 -a-p -s-p-repeat" string="progress" string-repeat="" string-self-disable="" string-id="sticky-container-2" string-enter-vp="top" {...V}>
          <GridContent scope={S} className="sticky" cols="12" mcols="6">
            {!mobile && (
              <p className="tt-1 -p-hp" style={{ '--l-delay': '0' } as CSSProperties} string="split" string-split="line" {...V}>
                {' Each piece is sculpted with reverence in our in-house ateliers. '}
              </p>
            )}
            {!mobile && (
              <p className="tt-2 -p-hp" style={{ '--l-delay': '1' } as CSSProperties} string="split" string-split="line" {...V}>
                {' Where form, finish, and feeling converge into objects of lasting significance. '}
              </p>
            )}
            {!mobile && (
              <p className="tt-3 -m" style={{ '--l-delay': '2' } as CSSProperties} string="split" string-split="line" {...V}>
                {` ${CUSTOMISATION} `}
              </p>
            )}
            <div className="button-wrap -a-to-bottom" {...V}>
              <BaseButton text="Explore Categories" big routeurl={ROUTES.furniture} />
            </div>
            <div className="sequesnce-nav" string-copy-from="sticky-container" {...V}>
              <KeyedTransition
                tkey={NAMES[index]}
                name="-t-title"
                duration={{ enter: 900, leave: 0 }}
                render={(k) => (
                  <span className="place-name -h5 -a-to-bottom" {...V}>
                    {k}
                  </span>
                )}
              />
              <nav {...V}>
                <div className="order -h5 -a-to-top" {...V}>
                  <label {...V} />
                  <span {...V}>
                    <KeyedTransition tkey={index} name="-t-number" duration={{ enter: 900, leave: 0 }} render={(k) => <span {...V}>{Number(k) + 1}</span>} />
                    <span {...V}>/{COUNT}</span>
                  </span>
                </div>
              </nav>
            </div>
          </GridContent>
        </div>
      </GridRow>
    </section>
  );
}
