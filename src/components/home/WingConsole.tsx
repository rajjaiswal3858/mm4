'use client';

// Home › the Wing Console film (public/videos/wing-console.mp4): its doors open and close in a loop.
// Birds fly out of the console as each pair of doors opens; they are placed from the film's own clock,
// so they stay in step when it loops, stalls or pauses. Styles: "Wing Console film" in app.css.
import { useEffect, useRef } from 'react';
import { PRODUCTS, ROUTES, SITE } from '@/content/marquis';
import TLink from '../app/TLink';
import EnquireButton from '../catalogue/EnquireButton';
import { slug } from '../collections/slug';

const PIECE = PRODUCTS.wingConsole;
const COLLECTION = PIECE.collection ?? 'Angel';
const FLIGHT = 3.4; // seconds a bird is in the air

// `at`: second of the film the bird leaves at. `from`: where, in % of the picture. `to`: how far it flies,
// in % of the picture's width and height. The centre doors open at about 0:01, the side doors at 0:05.
const BIRDS = [
  { at: 0.9, from: [50, 48], to: [-36, -62], size: 1 },
  { at: 1.05, from: [51, 50], to: [30, -74], size: 0.8 },
  { at: 1.25, from: [49, 46], to: [-10, -92], size: 0.65 },
  { at: 1.45, from: [52, 50], to: [50, -48], size: 0.9 },
  { at: 1.7, from: [48, 52], to: [-56, -40], size: 0.75 },
  { at: 5.0, from: [23, 48], to: [-30, -60], size: 0.85 },
  { at: 5.3, from: [24, 50], to: [-8, -80], size: 0.65 },
  { at: 5.1, from: [77, 48], to: [28, -64], size: 0.9 },
  { at: 5.4, from: [76, 50], to: [6, -84], size: 0.7 },
];

export default function WingConsole() {
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = stage.current!, v = video.current!;
    const birds = Array.from(el.querySelectorAll<HTMLElement>('.bird'));
    // Reduced motion: the film waits for the visitor to start it, and no birds.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.controls = true; v.preload = 'metadata'; return; }
    v.muted = true;

    let raf = 0;
    const draw = () => {
      const t = v.currentTime, w = el.clientWidth, h = el.clientHeight;
      BIRDS.forEach((b, i) => {
        const p = (t - b.at) / FLIGHT;
        const s = birds[i].style;
        if (p <= 0 || p >= 1) { s.opacity = '0'; return; }
        const go = 1 - (1 - p) ** 2; // quick out of the doors, then gliding
        const x = (b.from[0] + b.to[0] * go) * w / 100;
        const y = (b.from[1] + b.to[1] * go + Math.sin(p * Math.PI * 2 + i) * 2.5) * h / 100;
        const side = b.to[0] < 0 ? -1 : 1;
        const k = b.size * (0.5 + 0.5 * go);
        // Nose up on the way out of the doors, levelling off into the glide.
        const tilt = Math.max(-28, Math.atan2(b.to[1] * h, Math.abs(b.to[0]) * w) * 180 / Math.PI) * (1 - go * 0.7);
        s.opacity = String(Math.min(1, p / 0.1, (1 - p) / 0.3));
        s.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(side * k).toFixed(3)}, ${k.toFixed(3)}) rotate(${tilt.toFixed(1)}deg)`;
      });
      raf = v.paused ? 0 : requestAnimationFrame(draw);
    };
    const run = () => { if (!raf) raf = requestAnimationFrame(draw); };
    v.addEventListener('playing', run);
    v.addEventListener('seeked', run);

    // Plays only while it is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { /* autoplay refused: the first frame stays */ });
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      v.removeEventListener('playing', run);
      v.removeEventListener('seeked', run);
      v.pause();
    };
  }, []);

  return (
    <section className="mm-wing" data-header-color="dark" string="" string-id="wing-console" aria-labelledby="mm-wing-title">
      <p className="eyebrow">{COLLECTION} Collection</p>
      <h2 id="mm-wing-title">{PIECE.name}</h2>
      <div ref={stage} className="stage">
        <video ref={video} src="/videos/wing-console.mp4" poster="/videos/wing-console-poster.webp" muted loop playsInline preload="none" aria-label={`The ${PIECE.name}: its doors open on a wine velvet interior and mirrored side cabinets`} />
        <div className="birds" aria-hidden="true">
          <svg className="defs" width="0" height="0">
            <linearGradient id="mm-wing-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ecd08c" />
              <stop offset="0.55" stopColor="#c39a4a" />
              <stop offset="1" stopColor="#8f6527" />
            </linearGradient>
            <linearGradient id="mm-wing-trail" gradientUnits="userSpaceOnUse" x1="4" y1="0" x2="-80" y2="0">
              <stop offset="0" stopColor="#b08a45" stopOpacity="0.8" />
              <stop offset="1" stopColor="#b08a45" stopOpacity="0" />
            </linearGradient>
          </svg>
          {BIRDS.map((b, i) => (
            <svg key={i} className="bird" viewBox="0 0 64 48">
              <path className="trail" d="M2 39C-20 46-46 34-80 48" />
              <path className="wing -far" d="M34 26c-1-9 3-17 12-22 0 4 1 5-1 8 2 1 1 4-1 6 2 1 0 4-3 8z" />
              <path d="M10 31c7-5 19-7 30-5 2-2 6-3 9-1l7 2-7 2c-2 3-6 4-10 4-9 3-19 3-26 1L2 39l8-8z" />
              <path className="wing" d="M22 28C14 18 13 7 20 0c1 4 3 5 3 8 3-1 4 1 4 4 3-1 5 1 5 4 3 0 5 2 6 11z" />
            </svg>
          ))}
        </div>
      </div>
      <div className="text">
        <p className="motto">{SITE.name} — Grandeur. Artistry. Effortless Panache.</p>
        <p>Drawn from the majesty of celestial flight: gold leaf, hand-painted birds and fluted doors that open on wine velvet and mirror.</p>
        <div>
          <EnquireButton about={`the ${PIECE.name}`}>Enquire about this piece</EnquireButton>
          <TLink href={`${ROUTES.collections}/${slug(COLLECTION)}`}>View the {COLLECTION} collection</TLink>
        </div>
      </div>
    </section>
  );
}
