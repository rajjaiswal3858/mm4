// Smooth scroll to a position. It moves the page through StringTune, so it cannot compete with the wheel
// smoothing the way the browser's own `behavior: 'smooth'` does, and it lets go as soon as the visitor scrolls.
import { getStringTune } from './stringTune';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
let stopCurrent: (() => void) | null = null;

export function glideTo(el: HTMLElement) {
  stopCurrent?.();
  const st = getStringTune();
  // Measured on every frame: the target keeps its place even if something above it changes height.
  const target = () => Math.max(0, Math.min(Math.ceil(el.getBoundingClientRect().top + window.scrollY), document.documentElement.scrollHeight - window.innerHeight));
  const go = (y: number) => (st ? st.scrollTo({ position: y, immediate: true }) : window.scrollTo(0, y));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return go(target());

  const from = window.scrollY;
  const ms = Math.min(1600, 600 + Math.abs(target() - from) * 0.15);
  let start = 0;
  let raf = 0;
  const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
  const stop = () => {
    cancelAnimationFrame(raf);
    events.forEach((n) => window.removeEventListener(n, stop));
    if (stopCurrent === stop) stopCurrent = null;
  };
  const step = (now: number) => {
    start ||= now;
    const t = Math.min(1, (now - start) / ms);
    go(from + (target() - from) * ease(t));
    if (t < 1) raf = requestAnimationFrame(step);
    else stop();
  };
  stopCurrent = stop;
  events.forEach((n) => window.addEventListener(n, stop, { passive: true }));
  raf = requestAnimationFrame(step);
}
