'use client';

// About › opening: a gold dial that turns slowly, carrying arched photos that stay upright. The chapter whose
// photo is nearest the top is told in the middle. Dragging turns it by hand; a chapter's button or photo brings
// that chapter to the top; it can be paused. Styles: "About › Dial" in app.css.
import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';
import { ABOUT } from '@/content/marquis';
import { BaseImage } from '../base/Base';

const { chapters } = ABOUT;
// One photo a chapter, a third of a turn apart. The whole circle is in sight.
const STOPS = chapters.map((c) => ({ key: c.key, ...c.thumb }));
const STEP = 360 / STOPS.length;
const SPEED = 9; // degrees a second: a new chapter every thirteen seconds
const REST = 5000; // stillness after a chapter was chosen

const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`;
};
const marks = (count: number, from: number, to: (i: number) => number, offset = 0) =>
  Array.from({ length: count }, (_, i) => `M${at(from, offset + (i * 360) / count)}L${at(to(i), offset + (i * 360) / count)}`).join('');
const TICKS = marks(180, 342, (i) => (i % 5 ? 350 : 358));
const SPOKES = marks(12, 372, () => 462, 15);
const STAR = 'M0 -17 L3.500 -3.500 L17 0 L3.500 3.500 L0 17 L-3.500 3.500 L-17 0 L-3.500 -3.500 Z';

export default function AboutDial() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const wheel = useRef<HTMLDivElement>(null);
  const s = useRef({ angle: 0, target: null as number | null, restUntil: 0, paused: false, drag: null as null | { x: number; y: number; last: number; moved: number }, still: false });

  useEffect(() => {
    const el = wheel.current!;
    const items = Array.from(el.querySelectorAll<HTMLElement>('.stop'));
    const st = s.current;
    st.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (st.still) { st.paused = true; setPaused(true); }
    let raf = 0;
    let before = 0;
    const frame = (now: number) => {
      const dt = Math.min(now - before, 64);
      before = now;
      if (st.target !== null) {
        const left = st.target - st.angle;
        if (st.still || Math.abs(left) < 0.05) { st.angle = st.target; st.target = null; st.restUntil = now + REST; }
        else st.angle += left * (1 - Math.exp(-dt / 320));
      } else if (!st.drag && !st.paused && now > st.restUntil) st.angle += (SPEED * dt) / 1000;
      el.style.setProperty('--turn', `${st.angle.toFixed(3)}deg`);
      const top = ((Math.round(-st.angle / STEP) % STOPS.length) + STOPS.length) % STOPS.length;
      items.forEach((n, i) => n.classList.toggle('-top', i === top));
      setActive(top % chapters.length);
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) { before = performance.now(); raf = requestAnimationFrame(frame); }
    });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); };
  }, []);

  /** Turns the shorter way until this stop is at the top. */
  const turnTo = (stop: number) => {
    const st = s.current;
    const goal = -stop * STEP;
    st.target = goal + Math.round((st.angle - goal) / 360) * 360;
  };
  const toggle = () => { s.current.paused = !paused; s.current.restUntil = 0; setPaused(!paused); };

  const bearing = (e: PointerEvent) => {
    const r = wheel.current!.getBoundingClientRect();
    return (Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180) / Math.PI;
  };
  const down = (e: PointerEvent) => {
    if (e.button) return;
    s.current.drag = { x: e.clientX, y: e.clientY, last: bearing(e), moved: 0 };
  };
  const move = (e: PointerEvent) => {
    const { drag } = s.current;
    if (!drag) return;
    drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y));
    if (drag.moved < 6) return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    const now = bearing(e);
    s.current.target = null;
    s.current.angle += ((now - drag.last + 540) % 360) - 180;
    drag.last = now;
  };
  const up = (e: PointerEvent) => {
    const { drag } = s.current;
    s.current.drag = null;
    if (!drag || e.type === 'pointercancel') return;
    if (drag.moved >= 6) { s.current.restUntil = performance.now() + 1200; return; }
    const stop = (e.target as Element).closest<HTMLElement>('.stop');
    if (stop) turnTo(Number(stop.dataset.stop));
  };

  return (
    <section className="mm-dial" string="" string-id="about-dial" data-header-color="dark">
      <svg className="flow" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M150 -20C90 190 250 330 520 300S1010 60 1290 70 1580 190 1620 330" />
      </svg>
      <div className="intro -a-to-top" string="">
        <h1>{ABOUT.title.map((w) => <span key={w}>{w} </span>)}</h1>
        <p className="eyebrow">{ABOUT.eyebrow}</p>
        <p className="lead">{ABOUT.lead}</p>
      </div>
      <img className="piece -a-to-top" string="" src="/images/marquis/about-sculpture.webp" alt="A small sculpture of limestone, bronze and timber" width={303} height={316} style={{ '--l-delay': '0.35' } as CSSProperties} />
      <div className="dial -a-to-top" string="" style={{ '--l-delay': '0.2' } as CSSProperties}>
        <div ref={wheel} className="wheel" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          <svg className="ring" viewBox="-500 -500 1000 1000" aria-hidden="true">
            <circle r="446" /><circle r="400" className="thin" /><circle r="342" /><circle r="334" />
            <path className="thin" d={TICKS} />
            <path className="thin" d={SPOKES} />
            {[30, 90, 150, 210, 270, 330].map((deg) => <path key={deg} className="star" d={STAR} transform={`translate(${at(400, deg).replace(' ', ',')})`} />)}
          </svg>
          {STOPS.map((p, i) => (
            <div key={p.key} className="stop" data-stop={i} style={{ '--at': `${i * STEP}deg` } as CSSProperties}>
              <BaseImage fit className="arch" src={p.src} alt={p.alt} />
            </div>
          ))}
        </div>
        <div className="middle">
          <div className="told">
            {chapters.map((c, i) => (
              <div key={c.key} className={i === active ? '-on' : undefined}>
                <p className="chapter">0{i + 1} / Chapter {c.numeral}</p>
                <p className="name">{c.title}</p>
                <p className="short">{c.short}</p>
              </div>
            ))}
          </div>
          <div className="controls">
            {chapters.map((c, i) => (
              <button key={c.key} type="button" aria-label={`Chapter ${c.numeral}: ${c.title}`} aria-pressed={i === active} onClick={() => turnTo(i)}>{c.numeral}</button>
            ))}
            <button type="button" className="hold" aria-label={paused ? 'Turn the dial' : 'Pause the dial'} onClick={toggle}>
              <svg viewBox="0 0 12 12" aria-hidden="true"><path d={paused ? 'M3 1.500 L10.500 6 L3 10.500 Z' : 'M2.500 1.500 H4.800 V10.500 H2.500 Z M7.200 1.500 H9.500 V10.500 H7.200 Z'} /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
