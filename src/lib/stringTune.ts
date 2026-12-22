'use client';

// StringTune bootstrap — mirrors the original Nuxt plugin exactly:
// same modules, same order, same settings, started after hydration (scroll timing: see evenScroll).
import type { StringTune as StringTuneType } from '@fiddle-digital/string-tune';
import { useEffect, useRef } from 'react';
import { createNearLazy } from './nearLazy';

export type StringTuneInstance = StringTuneType;

let readyPromise: Promise<StringTuneInstance> | null = null;

// Next hydrates the page segment after the root layout. StringTune mutates the DOM (split text,
// input styles, classes), so it must not start before the page itself has hydrated — otherwise React
// sees server/client mismatches. Pages signal readiness via markPageHydrated() (MainFooter mounts last
// on every page); AppShell also calls it after a timeout as a fallback for footer-less routes.
let resolvePageHydrated: () => void = () => {};
const pageHydrated = new Promise<void>((r) => (resolvePageHydrated = r));
export const markPageHydrated = () => resolvePageHydrated();
let instance: StringTuneInstance | null = null;

// While an overlay is open StringTune's "disable" scroll mode cancels scrolling keys on `window`, even
// when they are typed into a field, so spaces went missing from the appointment form. Keep keystrokes
// aimed at a field from reaching it (React's own handlers have already run at this point).
const keepTyping = (e: KeyboardEvent) => {
  if (e.target instanceof Element && e.target.matches('input, textarea, select')) e.stopPropagation();
};

// The parts of StringTune's wheel smoothing (string-tune 1.2.7, pinned) used by evenScroll.
type SmoothMode = {
  isProg: boolean;
  onFrame(): void;
  onScroll(e: Event): void;
  computeStep(current: number, target: number, delta: number, speed: number, accel: number, decel: number, maxDelta: number, bottom: number, out: { absVelocity: number }): void;
};

/**
 * StringTune moves the page a fixed fraction per update and counts on exactly 60 updates a second, enforced
 * by a timer. That timer regularly misses a 60 Hz screen's frame by a hair, and leaves out more than half of
 * the frames of a 120/144 Hz screen, so scrolling stuttered everywhere. Here it updates on every screen frame
 * and each step is scaled by the time that really passed: same speed and glide, on any screen.
 */
function evenScroll(st: StringTuneInstance) {
  const { scrollManager, data } = st as unknown as { scrollManager: { modes: Map<string, SmoothMode> }; data: { scroll: { current: number } } };
  const mode = scrollManager.modes.get('smooth');
  if (!mode) return;
  const { onFrame, onScroll, computeStep } = mode;
  let frames = 1; // time since the last update, in 60ths of a second
  let last = 0;
  mode.onFrame = () => {
    const now = Number(document.timeline.currentTime ?? performance.now()); // the frame's own time: free of jitter
    // After a long freeze carry on from where the page is rather than leaping ahead.
    frames = last ? Math.min(4, Math.max(0.1, ((now - last) * 60) / 1000)) : 1;
    last = now;
    onFrame.call(mode);
  };
  mode.computeStep = (current, target, delta, speed, accel, decel, maxDelta, bottom, out) => {
    computeStep.call(mode, current, target, delta, 1 - (1 - speed) ** frames, 1 - (1 - accel) ** frames, decel, maxDelta, bottom, out);
    out.absVelocity /= frames;
  };
  // The browser reports the last step of a glide one frame late; taken for a scroll by the visitor, it
  // cancelled a wheel turn made in that moment.
  mode.onScroll = (e) => {
    if (!mode.isProg && Math.abs(window.scrollY - data.scroll.current) < 1) return;
    onScroll.call(mode, e);
  };
}

export function initStringTune(): Promise<StringTuneInstance> {
  if (readyPromise) return readyPromise;
  document.addEventListener('keydown', keepTyping);
  readyPromise = pageHydrated.then(() => import('@fiddle-digital/string-tune')).then((m) => {
    const t = m.StringTune.getInstance();
    t.use(m.StringResponsive, { settings: { mobile: { min: 0, max: 1024, enable: true }, desktop: { min: 1025, max: undefined, enable: true } } });
    t.use(createNearLazy(m.StringLazy));
    t.use(m.StringCursor);
    t.use(m.StringSpotlight, { lerp: 0.9 });
    t.use(m.StringParallax);
    t.use(m.StringForm);
    t.use(m.StringProgress);
    t.use(m.StringProgressPart);
    t.use(m.StringLerp);
    t.use(m.StringSplit);
    t.use(m.StringSequence);
    t.use(m.StringLoading, { timeout: 1200 });
    // The site shipped an older StringTune build whose smooth-scroll physics were:
    // speed 0.1, speedAccelerate 0.25, no wheel multiplier, stop at |velocity| < 0.1.
    // npm 1.2.7 defaults differ (speed .09, accel .42, multiplier 1.1, stop .08) — restore the originals.
    // acceleration maps to speedAccelerate as 0.1 + 0.4 * a  →  a = 0.375 gives 0.25.
    t.scroll.configure({ speed: 0.1, acceleration: 0.375, multiplier: 1, stopThreshold: 0.1 });
    evenScroll(t);
    t.start(0); // every frame
    instance = t;
    return t;
  });
  return readyPromise;
}

/** The instance once started (null during SSR / before init). */
export const getStringTune = () => instance;

/**
 * Run `setup` once StringTune is ready (after mount). `setup` may return a cleanup.
 * Event handlers registered with `st.on` should be removed in the cleanup.
 */
export function useStringTune(setup: (st: StringTuneInstance) => void | (() => void), deps: unknown[] = []) {
  const ref = useRef(setup);
  ref.current = setup;
  useEffect(() => {
    let cleanup: void | (() => void);
    let cancelled = false;
    initStringTune().then((st) => {
      if (!cancelled) cleanup = ref.current(st);
    });
    return () => {
      cancelled = true;
      if (typeof cleanup === 'function') cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
