'use client';

// Home › Collections gallery (Places.vue, scope data-v-7eb8a498).
// Sticky gallery driven by StringTune's sequence module ("places-sequencer"), WebGL stone relief
// background on desktop, and an autoplay ring on the "next" button: it fills over 6s (pausing while
// either arrow is hovered), then clicks "next"; on every slide change it rewinds over 450ms.
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { HOME_COLLECTIONS } from '@/content/marquis';
import { useStringTune } from '@/lib/stringTune';
import { KeyedTransition } from '../app/VTransition';
import { BaseIcon, BaseImage, GridContent, GridRow } from '../base/Base';
import ReliefBackground from './ReliefBackground';
import type { ReliefOptions } from '@/lib/reliefLamp';

const S = 'data-v-7eb8a498';
const V = { [S]: '' };
const AUTOPLAY_MS = 6000;
const REWIND_MS = 450;
const EPS = 0.001;
const G = 0.07843;

// All eleven collections, each with its interior render.
const PLACES = HOME_COLLECTIONS.map((c) => ({ name: c.name, src: c.image }));
// The stylesheet places six photos around the gallery (.i-1 … .i-6); each opens its own slide.
const TILES = [1, 2, 4, 6, 8, 10];

const RELIEF: Partial<ReliefOptions> = {
  repeatX: 1, repeatY: 1, radius: 600, riseSpeed: 0.25, decaySpeed: 0.015, spread: 0.32,
  reliefIntensity: 35, parallax: 16, baseAmbient: 0.05, activeAmbient: 0.3, diffuse: 3.5, specular: 2.8,
  shininess: 24, textureBrightnessPower: 0.8, textureBrightnessMin: 0.3, textureBrightnessMax: 1,
  mouseLightHeight: 100, mouseLightRadius: 100, mouseLightIntensity: 1.5, shadowStrength: 0.4,
  lowColor: [G, G, G], highColor: [G * 3, G * 3, G * 3], backgroundColor: [G, G, G, 1],
};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function Places({ scope }: { scope: string }) {
  const [active, setActive] = useState(3);
  const [mobile, setMobile] = useState(false);
  const controller = useRef<HTMLDivElement>(null);
  const nextBtn = useRef<HTMLButtonElement>(null);
  const prevBtn = useRef<HTMLButtonElement>(null);
  const startRewind = useRef<() => void>(() => {});

  // Autoplay ring
  useEffect(() => {
    let raf = 0;
    let start = 0, elapsedAtPause = 0;
    let paused = false, hovering = false, rewinding = false, clicked = false;
    let rewindStart = 0, rewindFrom = 0, progress = 0, lastApplied = -1;

    const apply = (v: number) => {
      const p = clamp01(v);
      if (Math.abs(p - lastApplied) < EPS) return;
      nextBtn.current?.style.setProperty('--slide-progress', `${p * 360}deg`);
      lastApplied = p;
    };
    const onEnter = () => {
      hovering = true;
      if (paused || rewinding) return;
      paused = true;
      elapsedAtPause = performance.now() - start;
    };
    const onLeave = () => {
      hovering = false;
      if (!paused || rewinding) return;
      paused = false;
      start = performance.now() - elapsedAtPause;
    };
    const reset = () => { elapsedAtPause = 0; start = performance.now(); clicked = false; };
    startRewind.current = () => { rewinding = true; rewindStart = performance.now(); rewindFrom = progress; reset(); };
    const fire = () => {
      if (clicked || !nextBtn.current) return;
      clicked = true;
      nextBtn.current.click();
    };
    const tick = (now: number) => {
      if (rewinding) {
        const t = clamp01((now - rewindStart) / REWIND_MS);
        progress = rewindFrom * (1 - t);
        if (t >= 1) { progress = 0; rewinding = false; start = now; elapsedAtPause = 0; paused = hovering; }
      } else if (!paused) {
        progress = clamp01((now - start) / AUTOPLAY_MS);
        if (progress >= 1) { progress = 1; fire(); }
      }
      apply(progress);
      raf = requestAnimationFrame(tick);
    };

    apply(0);
    reset();
    // The ring repaints on every tick, so autoplay runs only while its button is on screen: ticking all the
    // time made the rest of the page scroll unevenly. The countdown continues from where it stopped.
    let hiddenAt = performance.now();
    const seen = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting;
      if (visible && !raf) {
        const away = performance.now() - hiddenAt;
        start += away;
        rewindStart += away;
        raf = requestAnimationFrame(tick);
      } else if (!visible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
        hiddenAt = performance.now();
      }
    });
    if (nextBtn.current) seen.observe(nextBtn.current);
    const btns = [nextBtn.current, prevBtn.current];
    btns.forEach((b) => { b?.addEventListener('mouseenter', onEnter); b?.addEventListener('mouseleave', onLeave); });
    return () => {
      seen.disconnect();
      cancelAnimationFrame(raf);
      btns.forEach((b) => { b?.removeEventListener('mouseenter', onEnter); b?.removeEventListener('mouseleave', onLeave); });
    };
  }, []);

  useStringTune((st) => {
    // Each newly shown photo stacks above the previous ones, so quick clicks in either direction keep
    // fading from what is on screen (the crossfade itself is in app.css).
    let top = 3;
    // The photos either side of the current one are painted underneath it ahead of time, so a click never
    // waits for a decode. This is done once the fade has finished: preparing a photo mid-fade drops frames.
    let warmTimer = 0;
    const warm = (step: number, delay: number) => {
      clearTimeout(warmTimer);
      warmTimer = window.setTimeout(() => {
        const n = PLACES.length;
        Array.from(controller.current?.children ?? []).forEach((el, i) =>
          el.toggleAttribute('data-warm', i === (step + 1) % n || i === (step - 1 + n) % n));
      }, delay);
    };
    warm(3, 0); // string-active-step
    const onActive = (e: { step: number }) => {
      const figure = controller.current?.children[e.step] as HTMLElement | undefined;
      figure?.style.setProperty('--stack', String(++top));
      warm(e.step, 1900);
      setActive(e.step);
      startRewind.current();
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('sequence:active:places-sequencer', onActive);
    st.on('screen:mobile', onMobile);
    return () => {
      clearTimeout(warmTimer);
      st.off('sequence:active:places-sequencer', onActive);
      st.off('screen:mobile', onMobile);
    };
  });

  return (
    <section className="c-places" string="" string-repeat="" string-id="places" data-header-color="light" {...{ [scope]: '' }} {...V}>
      <svg className="places-path" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="places-path-gradient" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#15141500" {...V} />
          <stop offset=".5" stopColor="#7b5136" {...V} />
          <stop offset="1" stopColor="#15141500" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#places-path-gradient)" strokeWidth="1" d="M517.1,0c246,127,804.3,132.3,752,234-27.9,54.4-412.5,84.1-649,16-228.9-65.9-467.4-48.1-462-27,15.1,59.1,394-184,527-73C924.7,350,14.1,621,250.1,1000" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <div className="title" {...V}>
        <span className="-lrg line-1" style={{ '--dx': '0.25', '--dy': '-1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
          Explore
        </span>
        <span className="-lrg line-2" style={{ '--dx': '0.25', '--dy': '-1' } as CSSProperties} aria-hidden="true" string="split" string-split="char[random(0,10)]" {...V}>
          Collections
        </span>
      </div>
      <span className="caption -h5 -m-h6" string="parallax" string-parallax="0.1" {...V}>
        <span {...V}>Grandeur.</span>
        <span {...V}>Artistry.</span>
        <span {...V}>Effortless Panache.</span>
      </span>
      <div className="places-story" {...V}>
        <div className="gl" {...V}>
          {!mobile && <ReliefBackground scope={S} imageSrc="/images/home/stone-wall.webp" options={RELIEF} />}
          {mobile && <span className="m-relief" string-copy-from="progress-end" {...V} />}
        </div>
        <GridRow scope={S}>
          <div className="sticky-container" string="progress" string-enter-vp="top" string-exit-vp="bottom" string-self-disable="" string-id="sticky-container" {...V}>
            <GridContent scope={S} cols="12" mcols="6">
              {!mobile &&
                TILES.map((step, i) => (
                  <BaseImage key={step} scope={S} decoding="async" fit className={`i i-${i + 1}`} src={PLACES[step].src} alt={`${PLACES[step].name} Collection`} string-copy-from="sticky-container" string="sequence" string-sequence-trigger={`places-sequencer[${step}]`} />
                ))}
              <div className="sequence-container" string-copy-from="sticky-container" {...V}>
                <div ref={controller} className="sequence-controller" string-copy-from="progress-end" string="sequence" string-entering-duration="places-sequencer[50]" string-leaving-duration="places-sequencer[1500]" string-active-step="places-sequencer[3]" {...V}>
                  {PLACES.map((p, i) => (
                    <BaseImage key={i} scope={S} fit decoding="async" src={p.src} alt={`${p.name} Collection interior by Marquis Manor`} string="sequence" string-sequence-trigger={`places-sequencer[${i}]`} />
                  ))}
                </div>
              </div>
              <div className="sequesnce-nav" string-copy-from="sticky-container" {...V}>
                <span className="place-name -h5" {...V}>
                  <KeyedTransition
                    tkey={PLACES[active]?.name ?? ''}
                    name="-t-name"
                    duration={{ enter: 1500, leave: 1500 }}
                    render={(k) => (
                      <span string="split" string-split="char" {...V}>
                        {k}
                      </span>
                    )}
                  />
                </span>
                <nav {...V}>
                  <button ref={prevBtn} className="prev" style={{ '--direction': '-1' } as CSSProperties} string="sequence" string-sequence-trigger="places-sequencer[prev|loop]" {...V}>
                    <BaseIcon scope={S} src="icon-50_arrow-left" />
                    <BaseIcon scope={S} src="icon-50_arrow-left" />
                  </button>
                  <button ref={nextBtn} className="next" string="sequence" string-sequence-trigger="places-sequencer[next|loop]" {...V}>
                    <BaseIcon scope={S} src="icon-50_arrow-right" />
                    <BaseIcon scope={S} src="icon-50_arrow-right" />
                  </button>
                  <div className="order -h5" {...V}>
                    <span {...V}>
                      <span {...V}>{active + 1}</span>
                      <span {...V}>/{PLACES.length}</span>
                    </span>
                  </div>
                </nav>
              </div>
            </GridContent>
          </div>
        </GridRow>
        <div className="progress-end" string="progress" string-easing="cubic-bezier(0.6,.45,.44,1.02)" string-id="progress-end" string-key="--progress-ending" string-self-disable="" string-offset-top="-50%" string-offset-bottom="50%" {...V} />
      </div>
    </section>
  );
}
