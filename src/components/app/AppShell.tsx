'use client';

// Port of the original `layouts/default.vue`:
//  • boots StringTune and the global plugins (cursor trail, cookie consent, header colours)
//  • runs the page-transition overlay (also the intro "loader" on first load)
//  • sequences route changes: overlay in (1.2s) → route swap → scroll reset/rebuild → overlay out (1.5s)
//  • hosts the header, the IP badge and the "Thank you" submission modal
import { usePathname, useRouter } from 'next/navigation';
import { createContext, CSSProperties, ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { CONTACT, ENQUIRY, ROUTES, SITE } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { startCookieConsent } from '@/lib/cookieConsent';
import { trail } from '@/lib/cursorTrail';
import { glideTo } from '@/lib/glide';
import { createHeaderColorBinder } from '@/lib/headerColor';
import { initStringTune, markPageHydrated, StringTuneInstance } from '@/lib/stringTune';
import MainHeader from '../layout/MainHeader';
import Vault from '../layout/Vault';
import BaseButton from '../base/BaseButton';
import TLink from './TLink';
import VTransition from './VTransition';

type AppCtx = { navigate: (href: string) => void };
const Ctx = createContext<AppCtx>({ navigate: () => {} });
export const useApp = () => useContext(Ctx);

const TRANSITION_MS = 1200;

/** Element a "#name" link leads to: the section with that id, else the page's own handler of such names. */
const hashTarget = (hash: string) =>
  hash ? document.getElementById(hash) ?? document.querySelector<HTMLElement>('[data-hash-target]') : null;

export default function AppShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [overlay, setOverlay] = useState(true);
  const [topPosition, setTopPosition] = useState(0);
  const [successModal, setSuccessModal] = useState(false);
  const stRef = useRef<StringTuneInstance | null>(null);
  const pending = useRef<string | null>(null);
  const busy = useRef(false);
  const lastPath = useRef(pathname);
  const binder = useRef<ReturnType<typeof createHeaderColorBinder> | null>(null);

  const setScrollModes = (enabled: boolean) => {
    const st = stRef.current;
    if (!st) return;
    st.scrollDesktopMode = enabled ? 'smooth' : 'disable';
    st.scrollMobileMode = enabled ? 'default' : 'disable';
  };

  // Overlay in: freeze scrolling and cover the current viewport.
  const beginTransition = useCallback(() => {
    busy.current = true;
    setScrollModes(false);
    setTopPosition(window.scrollY);
    setOverlay(true);
    bus.emit('page-change-call');
    document.documentElement.classList.remove('-ready');
  }, []);

  // New page is in place: reset scroll, rebuild StringTune + header colours, overlay out.
  const finishTransition = useCallback(() => {
    const html = document.documentElement;
    const st = stRef.current;
    html.classList.add('-ready');
    window.scrollTo(0, 0);
    if (st) st.scrollPosition = 0;
    setOverlay(false);
    requestAnimationFrame(() => {
      if (st) {
        (st as unknown as { canRebuild: boolean }).canRebuild = true;
        st.onResize(true);
      }
      // Links such as /collections#ocean open the page at that section.
      const target = hashTarget(window.location.hash.slice(1));
      if (target) {
        const y = Math.ceil(target.getBoundingClientRect().top + window.scrollY);
        window.scrollTo(0, y);
        if (st) st.scrollPosition = y;
        target.focus({ preventScroll: true });
      }
      binder.current?.bind();
      busy.current = false;
    });
    setScrollModes(true);
  }, []);

  const navigate = useCallback(
    (href: string) => {
      if (busy.current) return;
      const [path, hash] = href.split('#');
      if (path === pathname) {
        const target = hashTarget(hash);
        if (!target) return;
        window.history.replaceState(window.history.state, '', href);
        bus.emit('hash-target', hash);
        glideTo(target);
        target.focus({ preventScroll: true });
        return;
      }
      beginTransition();
      window.setTimeout(() => {
        pending.current = path;
        router.push(href, { scroll: false });
      }, TRANSITION_MS);
    },
    [pathname, router, beginTransition],
  );

  // Route actually changed (via navigate() or browser back/forward).
  useEffect(() => {
    if (pathname === lastPath.current) return;
    lastPath.current = pathname;
    if (pending.current === pathname) {
      pending.current = null;
      finishTransition();
      trail.mount();
    } else {
      // History navigation: content already swapped; still play the overlay like the original.
      beginTransition();
      window.setTimeout(() => {
        finishTransition();
        trail.mount();
      }, TRANSITION_MS);
    }
  }, [pathname, beginTransition, finishTransition]);

  // App mount: same sequence as the original layout's onMounted.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const html = document.documentElement;
    const setVhVw = () => {
      html.style.setProperty('--vh', `${html.clientHeight * 0.01}px`);
      html.style.setProperty('--vw', `${html.clientWidth * 0.01}px`);
    };
    setVhVw();
    binder.current = createHeaderColorBinder((dark) => bus.emit('header-dark', dark));

    let vhUnit = html.clientHeight * 0.01;
    const onScroll = (y: number) => bus.emit('header-scrolled', y > vhUnit * 50);
    const onResize = () => { setVhVw(); vhUnit = html.clientHeight * 0.01; };
    const offStop = bus.on('scroll-stop', () => setScrollModes(false));
    const offRun = bus.on('scroll-run', () => setScrollModes(true));
    const offModal = bus.on('show-success-modal', (v: boolean) => setSuccessModal(v));

    let cancelled = false;
    let introTimer = 0;
    const hydrationFallback = window.setTimeout(markPageHydrated, 2000);
    initStringTune().then((st) => {
      if (cancelled) return;
      stRef.current = st;
      st.onResize(true);
      st.scrollPosition = 0;
      setScrollModes(false);
      st.on('scroll', onScroll);
      binder.current?.bind();
      // Intro: the overlay is already visible from SSR; reveal the page after the same delay.
      busy.current = true;
      html.classList.remove('-ready');
      introTimer = window.setTimeout(finishTransition, TRANSITION_MS);
    });
    if (window.innerWidth > 1024) window.addEventListener('resize', onResize);
    startCookieConsent();
    trail.mount();

    return () => {
      cancelled = true;
      clearTimeout(introTimer);
      clearTimeout(hydrationFallback);
      stRef.current?.off('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      offStop(); offRun(); offModal();
      binder.current?.cleanup();
    };
  }, [finishTransition]);

  const closeModal = () => {
    setSuccessModal(false);
    document.documentElement.classList.remove('-isolate');
    bus.emit('scroll-run');
  };

  return (
    <Ctx.Provider value={{ navigate }}>
      <div id="ImaginePossible">
        <Vault />
        {children}
        <MainHeader />
        <svg data-v-55c3b488="">
          <use href="#ip" />
        </svg>
        <VTransition show={overlay} name="-t-transition" duration={{ enter: 1200, leave: 1500 }}>
          <div className="page-transition" style={{ '--top-position': String(topPosition) } as CSSProperties}>
            <div className="g">
              <span style={{ '--order': '1', '--order-back': '4' } as CSSProperties} />
              <span style={{ '--order': '2', '--order-back': '3' } as CSSProperties} />
              <span style={{ '--order': '3', '--order-back': '2' } as CSSProperties} />
              <span style={{ '--order': '4', '--order-back': '1' } as CSSProperties} />
            </div>
            <div className="t">
              <span>
                <span className="-h5 the" style={{ '--order': '1' } as CSSProperties}>{SITE.logo.the}</span>
                {/* U+00A0 like the original: a regular leading space would collapse in these inline-blocks */}
                <span className="-h5 obsidian" style={{ '--order': '2' } as CSSProperties}>{`\u00a0${SITE.logo.first}`}</span>
                <span className="-h5 assembly" style={{ '--order': '3' } as CSSProperties}>{`\u00a0${SITE.logo.second}`}</span>
              </span>
            </div>
          </div>
        </VTransition>
        <VTransition show={overlay} name="-t-m-transition" duration={{ enter: 1200, leave: 1500 }}>
          <div className="m-transition-underlay" style={{ '--top-position': String(topPosition) } as CSSProperties} />
        </VTransition>
        <VTransition show={successModal} name="-t-submission" duration={{ enter: 2100, leave: 1500 }}>
          <div className="submission-modal" string-isolation="">
            <span className="overlay" onClick={closeModal} />
            <div className="content">
              <span className="-h3">{ENQUIRY.thanks.title}</span>
              <p className="tt-1">
                {'Your e-mail app has opened with your appointment request to '}
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                {'. Send it and a Marquis Manor designer will be in touch.'}
              </p>
              <p className="tt-2">
                {'Prefer to call? '}
                <a href={`tel:${CONTACT.phone}`}>{CONTACT.phone}</a>
                {' · '}
                <TLink href={ROUTES.contact}>Contact</TLink>
              </p>
              <BaseButton text="Close" big onClick={closeModal} />
            </div>
          </div>
        </VTransition>
      </div>
    </Ctx.Provider>
  );
}
