// Desktop cursor trail: a fixed full-screen 2D canvas drawing a tapered ribbon that follows the
// pointer with spring/inertia physics. Ported from the original site's `cursor-trail` plugin
// (same physics constants and colours).
export type TrailOptions = {
  length: number; maxWidth: number; minWidth: number;
  colorBase: string; colorEnd: string; alphaBase: number; alphaEnd: number;
  damping: number; inertiaRetention: number; inertiaInfluence: number; inertiaStrength: number;
  speedInfluence: number; speedMax: number; speedSmoothing: number; blendMode: GlobalCompositeOperation;
};
export type TrailController = {
  setColors(base: string, end: string): void;
  setAlpha(base: number, end: number): void;
  setColor(base: string, end: string, alphaBase: number, alphaEnd: number): void;
  destroy(): void;
};

const SELECTOR = 'canvas[data-cursor-trail="hero"]';

export const isTouchLike = () =>
  (matchMedia('(pointer: coarse)').matches && matchMedia('(hover: none)').matches) || matchMedia('(max-width: 1024px)').matches;

export function createCursorTrail(opts: Partial<TrailOptions> = {}): TrailController | null {
  if (matchMedia('(pointer: coarse)').matches || matchMedia('(hover: none)').matches || matchMedia('(max-width: 1024px)').matches) return null;
  document.querySelectorAll(SELECTOR).forEach((c) => c.remove());

  const n: TrailOptions = {
    length: 40, maxWidth: 40, minWidth: 0, colorBase: '0, 0, 0', colorEnd: '0, 0, 0', alphaBase: 0.8, alphaEnd: 0.8,
    damping: 0.15, inertiaRetention: 0.95, inertiaInfluence: 0.17, inertiaStrength: 0.15, speedInfluence: 0.6,
    speedMax: 2200, speedSmoothing: 0.18, blendMode: 'source-over', ...opts,
  };

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true }) as CanvasRenderingContext2D | null;
  if (!ctx) return null;
  Object.assign(canvas.style, {
    position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
    pointerEvents: 'none', zIndex: '9999', backgroundColor: 'transparent',
  });
  canvas.setAttribute('data-cursor-trail', 'hero');
  document.body.appendChild(canvas);

  let W = 0, H = 0;
  const pts = Array.from({ length: n.length }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  const target = { x: 0, y: 0 };
  const left = Array.from({ length: n.length }, () => ({ x: 0, y: 0 }));
  const right = Array.from({ length: n.length }, () => ({ x: 0, y: 0 }));
  let raf = 0, hasPointer = false, alpha = 1, destroyed = false, hidden = false;
  let lastX = 0, lastY = 0, lastT = 0, speed = 0;
  let still = 0; // frames in a row in which nothing visibly moved
  let curAlpha = -1, curBlend: GlobalCompositeOperation = 'source-over';
  let cBase = '', cEnd = '', aBase = -1, aEnd = -1;
  const rgbA = [0, 0, 0], rgbB = [0, 0, 0];
  const parse = (s: string, out: number[]) => {
    const p = s.split(',');
    out[0] = parseInt(p[0], 10) || 0; out[1] = parseInt(p[1], 10) || 0; out[2] = parseInt(p[2], 10) || 0;
  };
  parse(n.colorBase, rgbA); parse(n.colorEnd, rgbB);

  const schedule = () => { if (!destroyed && !raf) raf = requestAnimationFrame(draw); };
  const cancel = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };

  const resize = () => {
    W = innerWidth; H = innerHeight;
    canvas.width = Math.floor(W); canvas.height = Math.floor(H);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (!hasPointer) {
      const cx = W / 2, cy = H / 2;
      pts.forEach((p) => { p.x = cx; p.y = cy; p.vx = 0; p.vy = 0; });
      target.x = cx; target.y = cy; lastX = cx; lastY = cy; lastT = performance.now();
    }
  };

  const move = (x: number, y: number) => {
    const now = performance.now();
    // Ignore synthetic events in the extreme corners (pointer leaving the window).
    if (hasPointer && ((x <= 1 && y <= 1) || (x <= 1 && y >= H - 1) || (x >= W - 1 && y <= 1) || (x >= W - 1 && y >= H - 1))) return;
    if (!hasPointer) {
      hasPointer = true; lastX = x; lastY = y; lastT = now; alpha = 1;
      pts.forEach((p) => { p.x = x; p.y = y; p.vx = 0; p.vy = 0; });
      target.x = x; target.y = y;
      return;
    }
    const dt = Math.max(1, now - lastT) / 1000;
    const v = Math.hypot(x - lastX, y - lastY) / dt;
    const s = Math.min(1, v / n.speedMax);
    speed = speed + (s - speed) * n.speedSmoothing;
    lastX = x; lastY = y; lastT = now; target.x = x; target.y = y; alpha = 1;
    still = 0;
    schedule();
  };

  const onPointer = (e: PointerEvent | MouseEvent) => move(e.clientX, e.clientY);
  const onTouch = (e: TouchEvent) => { if (e.touches.length) move(e.touches[0].clientX, e.touches[0].clientY); };
  const onLeave = () => { hasPointer = false; };
  const onVis = () => { if (document.hidden) { hidden = true; cancel(); return; } hidden = false; schedule(); };
  const hasPE = 'PointerEvent' in window;
  if (hasPE) { addEventListener('pointermove', onPointer, { passive: true }); document.addEventListener('pointerleave', onLeave); }
  else { addEventListener('mousemove', onPointer, { passive: true }); document.addEventListener('mouseleave', onLeave); }
  addEventListener('touchmove', onTouch, { passive: true });
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onVis);
  resize();

  function draw() {
    raf = 0;
    if (destroyed || hidden) return;
    const ret = n.inertiaRetention;
    ctx!.clearRect(0, 0, W, H);
    const boost = 1 + n.speedInfluence * speed;
    const k = n.damping + 0.1;
    const dx = (target.x - pts[0].x) * k, dy = (target.y - pts[0].y) * k;
    const inf = n.inertiaInfluence * boost, str = n.inertiaStrength * boost;
    pts[0].vx = pts[0].vx * ret + dx * inf;
    pts[0].vy = pts[0].vy * ret + dy * inf;
    pts[0].x += dx + pts[0].vx * str;
    pts[0].y += dy + pts[0].vy * str;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const fx = (a.x - b.x) * n.damping, fy = (a.y - b.y) * n.damping;
      b.vx = b.vx * n.inertiaRetention + fx * n.inertiaInfluence * 2;
      b.vy = b.vy * n.inertiaRetention + fy * n.inertiaInfluence * 4;
      b.x += fx + b.vx * n.inertiaStrength;
      b.y += fy + b.vy * n.inertiaStrength;
    }
    if (pts.length < 3) { raf = requestAnimationFrame(draw); return; }
    if (curAlpha !== alpha) { ctx!.globalAlpha = alpha; curAlpha = alpha; }
    if (curBlend !== n.blendMode) { ctx!.globalCompositeOperation = n.blendMode; curBlend = n.blendMode; }

    // Ribbon edges: offset each point along its (averaged) normal by half the tapered width.
    for (let i = 0; i < pts.length; i++) {
      const t = i / (pts.length - 1);
      const w = (n.maxWidth * (1 - t) + n.minWidth * t) * boost;
      const p = pts[i], next = pts[i + 1] || p, prev = pts[i - 1] || p;
      let nx: number, ny: number;
      const norm = (ax: number, ay: number): [number, number] => {
        const l2 = ax * ax + ay * ay;
        if (l2 < 1e-10) return [0, 0];
        const inv = 1 / Math.sqrt(l2);
        return [-ay * inv, ax * inv];
      };
      if (i === 0) [nx, ny] = norm(next.x - p.x, next.y - p.y);
      else if (i === pts.length - 1) [nx, ny] = norm(p.x - prev.x, p.y - prev.y);
      else {
        const [ax, ay] = norm(p.x - prev.x, p.y - prev.y);
        const [bx, by] = norm(next.x - p.x, next.y - p.y);
        nx = (ax + bx) / 2; ny = (ay + by) / 2;
        const l2 = nx * nx + ny * ny;
        if (l2 >= 1e-10) { const inv = 1 / Math.sqrt(l2); nx *= inv; ny *= inv; }
      }
      const h = w / 2;
      left[i].x = p.x + nx * h; left[i].y = p.y + ny * h;
      right[i].x = p.x - nx * h; right[i].y = p.y - ny * h;
    }

    if (cBase !== n.colorBase || cEnd !== n.colorEnd || aBase !== n.alphaBase || aEnd !== n.alphaEnd) {
      cBase = n.colorBase; cEnd = n.colorEnd; aBase = n.alphaBase; aEnd = n.alphaEnd;
      parse(n.colorBase, rgbA); parse(n.colorEnd, rgbB);
    }
    const [r0, g0, b0] = rgbA, [r1, g1, b1] = rgbB;
    const last = pts.length - 1;
    for (let i = 0; i < last; i++) {
      const t0 = i / last, t1 = (i + 1) / last;
      const c0 = `rgba(${Math.round(r0 + (r1 - r0) * t0)},${Math.round(g0 + (g1 - g0) * t0)},${Math.round(b0 + (b1 - b0) * t0)},${n.alphaBase + (n.alphaEnd - n.alphaBase) * t0})`;
      const c1 = `rgba(${Math.round(r0 + (r1 - r0) * t1)},${Math.round(g0 + (g1 - g0) * t1)},${Math.round(b0 + (b1 - b0) * t1)},${n.alphaBase + (n.alphaEnd - n.alphaBase) * t1})`;
      const x0 = pts[i].x, y0 = pts[i].y, x1 = pts[i + 1].x, y1 = pts[i + 1].y;
      const d2 = (x1 - x0) * (x1 - x0) + (y1 - y0) * (y1 - y0);
      ctx!.beginPath();
      ctx!.moveTo(left[i].x, left[i].y);
      ctx!.lineTo(left[i + 1].x, left[i + 1].y);
      ctx!.lineTo(right[i + 1].x, right[i + 1].y);
      ctx!.lineTo(right[i].x, right[i].y);
      ctx!.closePath();
      if (d2 > 0.25) {
        const g = ctx!.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, c0); g.addColorStop(1, c1);
        ctx!.fillStyle = g;
      } else ctx!.fillStyle = c0;
      ctx!.fill();
    }
    // Once the ribbon has caught up with the pointer it has shrunk to nothing: stop redrawing this
    // full-screen layer (it competed with scrolling) until the pointer moves again.
    const moving = pts.some((p) => Math.abs(p.x - target.x) + Math.abs(p.y - target.y) + Math.abs(p.vx) + Math.abs(p.vy) > 0.05);
    still = moving ? 0 : still + 1;
    if (still < 3) raf = requestAnimationFrame(draw);
    else ctx!.clearRect(0, 0, W, H);
  }

  schedule();

  return {
    setColors: (a, b) => { n.colorBase = a; n.colorEnd = b; },
    setAlpha: (a, b) => { n.alphaBase = a; n.alphaEnd = b; },
    setColor: (a, b, c, d) => { n.colorBase = a; n.colorEnd = b; n.alphaBase = c; n.alphaEnd = d; },
    destroy: () => {
      destroyed = true;
      cancel();
      if (hasPE) { removeEventListener('pointermove', onPointer); document.removeEventListener('pointerleave', onLeave); }
      else { removeEventListener('mousemove', onPointer); document.removeEventListener('mouseleave', onLeave); }
      removeEventListener('touchmove', onTouch);
      removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      canvas.remove();
    },
  };
}

// Site configuration (same values as the original plugin).
export const SITE_TRAIL: Partial<TrailOptions> = {
  length: 60, maxWidth: 1, minWidth: 1, damping: 0.6,
  colorBase: '159, 175, 155', colorEnd: '198, 167, 106', alphaBase: 0.8, alphaEnd: 0.8,
  inertiaRetention: 0.8, inertiaInfluence: 0.3, inertiaStrength: 0.025,
  speedInfluence: 0.9, speedMax: 600, speedSmoothing: 0.2, blendMode: 'source-over',
};

let controller: TrailController | null = null;
export const trail = {
  mount() {
    controller?.destroy();
    controller = null;
    if (isTouchLike()) return;
    try {
      controller = createCursorTrail(SITE_TRAIL);
      controller?.setColor('159, 175, 155', '198, 167, 106', 0.8, 0.2);
    } catch (e) {
      console.error('[cursor-trail] mount failed:', e);
      controller = null;
    }
  },
  get: () => controller,
  setColor: (a: string, b: string, c: number, d: number) => controller?.setColor(a, b, c, d),
  setColors: (a: string, b: string) => controller?.setColors(a, b),
  setAlpha: (a: number, b: number) => controller?.setAlpha(a, b),
};
