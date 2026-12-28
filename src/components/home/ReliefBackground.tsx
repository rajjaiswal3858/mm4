'use client';

// Port of ReliefBackground.vue (scope data-v-21750f78): hosts the WebGL relief effect, sizes it to
// its wrapper, feeds it a damped scroll offset (scrollFactorActive while the wrapper is pinned at the
// viewport top, scrollFactorIdle otherwise) and pauses it when off-screen.
import { useEffect, useRef } from 'react';
import { DynamicReliefLampEffect, ReliefOptions } from '@/lib/reliefLamp';

const V = { 'data-v-21750f78': '' };

export default function ReliefBackground({
  imageSrc = '/images/home/stone-wall.webp',
  options = {},
  scrollFactorActive = 0.5,
  scrollFactorIdle = 0.25,
  scope,
}: {
  imageSrc?: string;
  options?: Partial<ReliefOptions>;
  scrollFactorActive?: number;
  scrollFactorIdle?: number;
  scope?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvas.current || !wrap.current) return;
    let fx: DynamicReliefLampEffect | null = null;
    try {
      fx = new DynamicReliefLampEffect(canvas.current, { ...options, autoResize: false });
    } catch {
      // No WebGL in this browser: a still, dimmed wall stands in for the lamp-lit one.
      const el = wrap.current;
      el.style.background = `linear-gradient(rgba(21, 20, 21, 0.72), rgba(21, 20, 21, 0.72)), url("${imageSrc}") center / cover`;
      canvas.current.style.display = 'none';
      return;
    }
    fx.setImage(imageSrc);
    const el = wrap.current;
    let offset = 0;
    let lastApplied = window.scrollY;
    let current = lastApplied;
    let wrapTop = 0;
    let w = 0, h = 0;
    let resizeRaf = 0, scrollRaf = 0;
    let visible = true;

    const measure = () => {
      if (!fx) return;
      const r = el.getBoundingClientRect();
      wrapTop = r.top + window.scrollY;
      const nw = Math.max(1, Math.floor(r.width));
      const nh = Math.max(1, Math.floor(r.height));
      if (nw !== w || nh !== h) { w = nw; h = nh; fx.resizeTo(nw, nh); }
    };
    const applyScroll = () => {
      if (!fx) return;
      scrollRaf = 0;
      const y = current;
      const d = y - lastApplied;
      if (d === 0) return;
      const factor = Math.abs(wrapTop - y) <= 1 ? scrollFactorActive : scrollFactorIdle;
      offset += d * factor;
      lastApplied = y;
      fx.setScroll(offset);
    };
    const schedule = () => { if (!scrollRaf) scrollRaf = requestAnimationFrame(applyScroll); };
    const onScroll = () => {
      if (!fx) return;
      const y = window.scrollY;
      if (y === current) return;
      current = y;
      if (!visible) { lastApplied = current; return; }
      schedule();
    };

    measure();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => { cancelAnimationFrame(resizeRaf); resizeRaf = requestAnimationFrame(measure); });
      ro.observe(el);
    } else window.addEventListener('resize', measure, { passive: true });

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const e = entries[0];
          if (!e) return;
          wrapTop = e.boundingClientRect.top + window.scrollY;
          visible = e.isIntersecting && e.intersectionRatio > 0;
          if (visible) { lastApplied = window.scrollY; current = lastApplied; fx?.resume(); schedule(); }
          else { if (scrollRaf) { cancelAnimationFrame(scrollRaf); scrollRaf = 0; } fx?.pause(); }
        },
        { threshold: [0, 0.01] },
      );
      io.observe(el);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      io?.disconnect();
      ro?.disconnect();
      cancelAnimationFrame(resizeRaf);
      cancelAnimationFrame(scrollRaf);
      fx?.destroy();
      fx = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imageSrc]);

  return (
    <div className="relief-bg" ref={wrap} {...(scope ? { [scope]: '' } : {})} {...V}>
      <canvas ref={canvas} {...V} />
    </div>
  );
}
