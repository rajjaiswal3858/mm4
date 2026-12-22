// StringTune's lazy module downloads every image on the page in full as soon as it connects, only to learn
// its aspect ratio. Here the ratio comes from a generated list (src/content/imageSizes.json, `npm run images`)
// and the file is requested when the image comes within about 1.5 screens of the viewport.
// Images still off-screen load two at a time at low priority, so they never hold up what is on screen.
// Very large images also have screen-sized copies; the smallest one that covers the image's real on-screen
// pixels is used (the full file if none does), because decoding a 42-megapixel photo mid-scroll freezes it.
// Images missing from the list keep the stock behaviour.
import type { StringLazy } from '@fiddle-digital/string-tune';
import sizes from '@/content/imageSizes.json';

type LazyState = { src: string; aspectReady: boolean; contentReady: boolean; contentLoading: boolean; allowSrcFallback?: boolean; width?: number; height?: number };
// Members of StringLazy (string-tune 1.2.7, pinned) that its typings mark as private.
type LazyInternals = {
  ensureState(img: HTMLImageElement): LazyState;
  handleInView(img: HTMLImageElement, state: LazyState, inView: boolean): void;
  prepareAspectRatio(img: HTMLImageElement): Promise<void>;
  activateImage(img: HTMLImageElement, state: LazyState): void;
  onObjectDisconnected(object: { htmlElement: HTMLElement }): void;
};
const AHEAD_AT_ONCE = 2;
const SIZES = sizes as unknown as Record<string, number[] | undefined>; // [width, height, ...widths of the copies]

function pickSource(img: HTMLImageElement): { url: string; width: number } | null {
  const full = img.getAttribute('string-lazy') ?? '';
  const size = SIZES[full];
  if (!size) return null;
  const [w, h, ...copies] = size;
  // Layout size, ignoring scroll transforms; with object-fit: cover the height can decide. Hidden: assume full width.
  const css = img.offsetWidth ? Math.max(img.offsetWidth, (img.offsetHeight * w) / h) : window.innerWidth;
  const need = css * (window.devicePixelRatio || 1);
  const width = copies.find((c) => c >= need);
  if (!width) return { url: full, width: w };
  return { url: full.replace('/images/', `/images/sized/${width}/`).replace(/\.\w+$/, '.webp'), width };
}

export function createNearLazy(Base: typeof StringLazy): typeof StringLazy {
  const Parent = Base as unknown as new (...args: unknown[]) => LazyInternals;
  class NearLazy extends Parent {
    private queue: HTMLImageElement[] = [];
    private loading = 0;

    private pump() {
      while (this.loading < AHEAD_AT_ONCE && this.queue.length) {
        const img = this.queue.shift()!;
        const state = this.ensureState(img);
        // Skip images that left the page or that scrolling into view has already started.
        if (!img.isConnected || state.contentReady || state.contentLoading) continue;
        this.loading++;
        const done = () => {
          img.removeEventListener('load', done);
          img.removeEventListener('error', done);
          this.loading--;
          this.pump();
        };
        img.addEventListener('load', done);
        img.addEventListener('error', done);
        const box = img.getBoundingClientRect();
        if (box.top > window.innerHeight || box.bottom < 0) img.fetchPriority = 'low';
        this.handleInView(img, state, true);
      }
    }

    private near = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const img = e.target as HTMLImageElement;
          this.near.unobserve(img);
          this.queue.push(img);
        }
        this.pump();
      },
      { rootMargin: '150% 0px' },
    );

    private shown = new Map<HTMLImageElement, number>();
    private resizeTimer = 0;
    // A larger window or higher zoom may need a sharper copy.
    private onViewportResize = () => {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = window.setTimeout(() => {
        for (const [img, width] of this.shown) {
          const best = pickSource(img);
          if (!best || best.width <= width) continue;
          this.shown.set(img, best.width);
          img.src = best.url;
        }
      }, 300);
    };

    constructor(...args: unknown[]) {
      super(...args);
      window.addEventListener('resize', this.onViewportResize, { passive: true });
    }

    activateImage(img: HTMLImageElement, state: LazyState) {
      const best = state.allowSrcFallback ? pickSource(img) : null;
      if (best) {
        state.src = best.url;
        this.shown.set(img, best.width);
      }
      super.activateImage(img, state);
    }

    async prepareAspectRatio(img: HTMLImageElement) {
      const state = this.ensureState(img);
      const size = SIZES[img.getAttribute('string-lazy') ?? ''];
      if (!size) return super.prepareAspectRatio(img);
      if (state.aspectReady) return;
      [state.width, state.height] = size;
      img.style.aspectRatio = `${size[0]} / ${size[1]}`;
      img.classList.add('-aspect-ready');
      state.aspectReady = true;
      state.allowSrcFallback = true; // load by URL, so repeated images share one download and one decode
      this.near.observe(img);
    }

    onObjectDisconnected(object: { htmlElement: HTMLElement }) {
      this.near.unobserve(object.htmlElement);
      this.shown.delete(object.htmlElement as HTMLImageElement);
      super.onObjectDisconnected(object);
    }
  }
  return NearLazy as unknown as typeof StringLazy;
}
