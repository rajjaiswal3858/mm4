'use client';

// Port of MainHeader.vue (scope data-v-81ce8483): fixed header, fullscreen navigation menu and
// the "Book an Appointment" request form (both teleported to the end of #ImaginePossible).
import { usePathname } from 'next/navigation';
import { CSSProperties, KeyboardEvent, MouseEvent, PointerEvent, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ENQUIRY, ROUTES, SITE } from '@/content/marquis';
import { bus } from '@/lib/bus';
import { EnquiryValues, sendEnquiry } from '@/lib/enquiry';
import { useStringTune } from '@/lib/stringTune';
import TLink from '../app/TLink';
import VTransition from '../app/VTransition';
import BaseButton from '../base/BaseButton';
import BaseInput from '../base/BaseInput';
import { BaseImage, GridRow } from '../base/Base';
import { HeaderPanel, MenuList, NavKey } from './HeaderNav';

const S = 'data-v-81ce8483';
const V = { [S]: '' };

function Logo() {
  return (
    <>
      <span className="-h5 the" {...V}>{SITE.logo.the}</span>
      <span className="-h5 obsidian" {...V}>{SITE.logo.first}</span>
      <span className="-h5 assembly" {...V}>{SITE.logo.second}</span>
      <span className="-mm" {...V}>{SITE.logo.tagline}</span>
    </>
  );
}

export default function MainHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  // Collection or piece the visitor asked about ("the Ocean collection"): written into the message field for them.
  const [topic, setTopic] = useState('');
  const [mounted, setMounted] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [topPosition, setTopPosition] = useState(0);
  // Collections / Categories: the panel under the header (desktop) and the list in the full-screen menu (phones).
  const [panel, setPanel] = useState<NavKey | null>(null);
  const [list, setList] = useState<NavKey | null>(null);
  const panelTimer = useRef(0);
  const checkboxRef = useRef<HTMLInputElement>(null);
  const successShown = useRef(false);
  const formOpenRef = useRef(formOpen);
  formOpenRef.current = formOpen;

  const isolate = (on: boolean) => {
    const html = document.documentElement;
    if (on) { html.classList.add('-isolate'); bus.emit('scroll-stop'); }
    else { html.classList.remove('-isolate'); bus.emit('scroll-run'); }
  };
  const toggleMenu = () => {
    setPanel(null);
    if (!menuOpen) setList(null);
    setTopPosition(window.scrollY);
    setMenuOpen((v) => { isolate(!v); return !v; });
  };
  const toggleForm = () => {
    setPanel(null);
    setTopPosition(window.scrollY);
    setFormOpen((v) => { isolate(!v); return !v; });
  };
  const toggleFormRef = useRef(toggleForm);
  toggleFormRef.current = toggleForm;

  useEffect(() => {
    const offs = [
      bus.on('header-scrolled', (v: boolean) => setScrolled(v)),
      bus.on('header-dark', (v: boolean) => setDark(v)),
      bus.on('toggle-form', (about?: string) => { setTopic(about ?? ''); toggleFormRef.current(); }),
    ];
    setMounted(true);
    return () => offs.forEach((off) => off());
  }, []);

  useStringTune((st) => {
    const onSubmit = (values: EnquiryValues) => {
      sendEnquiry(values);
      if (successShown.current) { document.documentElement.classList.add('-isolate'); bus.emit('scroll-stop'); }
      bus.emit('form-send');
      if (checkboxRef.current) checkboxRef.current.checked = false;
      toggleFormRef.current();
      window.setTimeout(() => { successShown.current = true; bus.emit('show-success-modal', true); }, 900);
    };
    const onMobile = (v: boolean) => setMobile(!!v);
    st.on('form:submit:admission-form-header', onSubmit);
    st.on('screen:mobile', onMobile);
    return () => {
      st.off('form:submit:admission-form-header', onSubmit);
      st.off('screen:mobile', onMobile);
    };
  });

  // A short delay before opening or closing, so crossing the header does not flash the panel.
  const showPanel = (next: NavKey | null, wait: number) => {
    window.clearTimeout(panelTimer.current);
    panelTimer.current = window.setTimeout(() => setPanel(next), wait);
  };
  const closePanel = () => showPanel(null, 0);
  useEffect(() => () => window.clearTimeout(panelTimer.current), []);

  const triggerOf = (t: EventTarget): NavKey | null =>
    !(t instanceof Element) ? null : t.closest('.button.places') ? 'collections' : t.closest('.button.objects') ? 'categories' : null;
  const onHeaderOver = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || mobile || menuOpen || formOpen) return;
    const key = triggerOf(e.target);
    if (key) showPanel(key, panel ? 60 : 120);
    else if ((e.target as Element).closest('.mm-nav')) window.clearTimeout(panelTimer.current);
    else showPanel(null, 250);
  };
  // Touch screens have no hover: the first tap opens the panel, the second follows the link.
  const touched = useRef(false);
  const onTrigger = (key: NavKey) => (e: MouseEvent) => {
    if (touched.current && panel !== key) { e.preventDefault(); showPanel(key, 0); }
    else closePanel();
  };
  useEffect(() => {
    if (!panel) return;
    const outside = (e: globalThis.PointerEvent) => { if (!(e.target as Element).closest?.('header')) setPanel(null); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [panel]);
  // Keyboard: Arrow Down on the button opens its panel and enters it, Escape returns to the button.
  const onHeaderKey = (e: KeyboardEvent<HTMLElement>) => {
    const header = e.currentTarget;
    const key = triggerOf(e.target);
    if (e.key === 'ArrowDown' && key) {
      e.preventDefault();
      showPanel(key, 0);
      window.setTimeout(() => header.querySelector<HTMLElement>(`.mm-nav .-${key} a`)?.focus(), 80);
    } else if (e.key === 'Escape' && panel) {
      header.querySelector<HTMLElement>(panel === 'collections' ? '.button.places' : '.button.objects')?.focus();
      closePanel();
    }
  };
  const openList = (key: NavKey) => (e: MouseEvent) => {
    if (mobile) { e.preventDefault(); setList(key); }
    else toggleMenu();
  };

  const headerCls = [scrolled && '-scrolled', dark && '-dark', (menuOpen || formOpen) && '-hidden'].filter(Boolean).join(' ');
  const portal = mounted ? document.getElementById('ImaginePossible') : null;

  return (
    <>
      <header
        className={headerCls}
        onPointerDownCapture={(e) => { touched.current = e.pointerType !== 'mouse'; }}
        onKeyDownCapture={() => { touched.current = false; }}
        onPointerOver={onHeaderOver}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') showPanel(null, 250); }}
        onKeyDown={onHeaderKey}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closePanel(); }}
        {...V}
      >
        <GridRow scope={S}>
          {pathname === '/' ? (
            <a href="/" className="-nl" {...V}>
              <Logo />
            </a>
          ) : (
            <TLink href="/" className="-nl" {...V}>
              <Logo />
            </TLink>
          )}
          {!mobile && <BaseButton extraClass="places" text="Collections" reverse routeurl={ROUTES.collections} expanded={panel === 'collections'} onClick={onTrigger('collections')}><i className="mm-caret" /></BaseButton>}
          {!mobile && <span className="sep" {...V} />}
          {!mobile && <BaseButton extraClass="objects" text="Categories" reverse routeurl={ROUTES.furniture} expanded={panel === 'categories'} onClick={onTrigger('categories')}><i className="mm-caret" /></BaseButton>}
          <BaseButton extraClass="request" text={ENQUIRY.headerButton} reverse onClick={() => bus.emit('toggle-form')} />
          <div className="menu-wrap" {...V}>
            <BaseButton extraClass="menu" text="Menu" onClick={toggleMenu}>
              <span className="menu-icon" {...V} data-v-f52f19c3-s="" />
            </BaseButton>
          </div>
        </GridRow>
        {!mobile && <HeaderPanel open={panel} onPick={closePanel} />}
      </header>

      {portal &&
        createPortal(
          <VTransition show={menuOpen} name="-t-menu" duration={{ enter: 2100, leave: 1500 }}>
            <div className="full-screen-menu" string-isolation="" style={{ '--top-position': String(topPosition) } as CSSProperties} {...V}>
              <span className="overlay" onClick={toggleMenu} {...V} />
              <div className={list ? 'oy mm-listing' : 'oy'} {...V}>
                <GridRow scope={S}>
                  <button className="button-close" onClick={toggleMenu} {...V}>
                    <span className="-h2 -m-h4" {...V}>Close</span>
                  </button>
                  <span className="close" onClick={toggleMenu} {...V} />
                  <div className="underlay" {...V}>
                    <div {...V} />
                  </div>
                  <nav {...V}>
                    <div className="guy" {...V}>
                      <BaseImage scope={S} src="/images/marquis/figures/halo-dining-chair.webp" alt="Halo Dining Chair by Marquis Manor" />
                      <span className="-h5 -m-hp" string="split" string-split="char[random(0,10)]" {...V}>Navigation</span>
                    </div>
                    {mobile && (
                      <TLink className="-h0 -mid-h1 -m-h2 -nl back-home" style={{ '--l-delay': '1' } as CSSProperties} href="/" string="split" string-split="char" onClick={toggleMenu} {...V}>
                        Home
                      </TLink>
                    )}
                    <TLink className="-h0 -mid-h1 -m-h2 -nl places" style={{ '--l-delay': '1' } as CSSProperties} href={ROUTES.collections} string="split" string-split="char" onClick={openList('collections')} {...V}>
                      Collections
                    </TLink>
                    <TLink className="-h0 -mid-h1 -m-h2 -nl objects" style={{ '--l-delay': '2' } as CSSProperties} href={ROUTES.furniture} string="split" string-split="char" onClick={openList('categories')} {...V}>
                      Categories
                    </TLink>
                    <TLink className="-h0 -mid-h1 -m-h2 -nl about" style={{ '--l-delay': '3' } as CSSProperties} href={ROUTES.about} string="split" string-split="char" onClick={toggleMenu} {...V}>
                      About
                    </TLink>
                    <TLink className="-h0 -mid-h1 -m-h2 -nl contacts" style={{ '--l-delay': '4' } as CSSProperties} href={ROUTES.contact} string="split" string-split="char" onClick={toggleMenu} {...V}>
                      Contact
                    </TLink>
                    <TLink className="-h0 -mid-h1 -m-h2 -nl people" style={{ '--l-delay': '5' } as CSSProperties} href={ROUTES.team} string="split" string-split="char" onClick={toggleMenu} {...V}>
                      Team
                    </TLink>
                  </nav>
                </GridRow>
                {list && <MenuList key={list} menu={list} onBack={() => setList(null)} onPick={toggleMenu} />}
              </div>
            </div>
          </VTransition>,
          portal,
        )}

      {portal &&
        createPortal(
          <VTransition show={formOpen} name="-t-form" duration={{ enter: 2100, leave: 1500 }}>
            <div className="full-screen-form" string-isolation="" style={{ '--top-position': String(topPosition) } as CSSProperties} {...V}>
              <span className="overlay" onClick={toggleForm} {...V} />
              <div className="oy" {...V}>
                <GridRow scope={S}>
                  <button className="button-close" onClick={toggleForm} {...V}>
                    <span className="-h2 -m-h4" {...V}>Close</span>
                  </button>
                  <span className="close" onClick={toggleForm} {...V} />
                  <div className="underlay" {...V}>
                    <div {...V}>
                      <BaseImage scope={S} fit className="i-c i-1" src="/images/about/w-bg.webp" alt="" string="sequence" string-sequence-trigger="admission-sequencer[0]" />
                    </div>
                  </div>
                  <form action="" string="form" string-id="admission-form-header" onSubmit={(e) => e.preventDefault()} {...V}>
                    <span className="-h1 -m-h3 title" {...V}>
                      <span string="split" string-split="char[random(0,10)]" {...V}>{ENQUIRY.title[0]}</span>
                      <span string="split" string-split="char[random(0,10)]" {...V}>{ENQUIRY.title[1]}</span>
                    </span>
                    <BaseInput scope={S} style={{ '--l-delay': '1' } as CSSProperties} className="name" cols="4" min name={ENQUIRY.fields.name.label} itsPlaceholder={ENQUIRY.fields.name.placeholder} forID="full_name_pop" autoComplete="name" stringRules="required|min:2" stringKey="name" string-input="admission-form[name]" />
                    <BaseInput scope={S} style={{ '--l-delay': '2' } as CSSProperties} className="email" cols="4" min name={ENQUIRY.fields.email.label} itsPlaceholder={ENQUIRY.fields.email.placeholder} forID="email_address_pop" inputMode="email" autoComplete="email" stringRules="required|email" stringKey="email" string-input="admission-form[email]" />
                    <BaseInput scope={S} style={{ '--l-delay': '3' } as CSSProperties} className="country" cols="4" min name={ENQUIRY.fields.phone.label} itsPlaceholder={ENQUIRY.fields.phone.placeholder} forID="phone_pop" inputMode="tel" autoComplete="tel" stringRules="required|min:6" stringKey="phone" string-input="admission-form[phone]" />
                    <BaseInput scope={S} style={{ '--l-delay': '4' } as CSSProperties} className="city" cols="4" min name={ENQUIRY.fields.city.label} itsPlaceholder={ENQUIRY.fields.city.placeholder} forID="city_pop" autoComplete="address-level2" stringRules="required" stringKey="city" string-input="admission-form[city]" />
                    <BaseInput scope={S} style={{ '--l-delay': '5' } as CSSProperties} className="tta" initial={topic && `I would like to know more about ${topic}.`} cols="6" min name={`${ENQUIRY.fields.message.l1} ${ENQUIRY.fields.message.l2}`} isTextarea itsPlaceholder={ENQUIRY.fields.message.placeholder} forID="message_pop" stringRules="required|min:10" stringKey="message" string-input="admission-form[message]" />
                    <div className="agreement checkbox-wrap -m" string-input="admission-form[agreement]" style={{ '--l-delay': '6' } as CSSProperties} {...V}>
                      <input ref={checkboxRef} type="checkbox" name="" id="agreement_pop" string-input="checked" {...V} />
                      <span className="checkmark" {...V} />
                      <label htmlFor="agreement_pop" {...V}>
                        {ENQUIRY.agreement}
                        <br {...V} />
                        <TLink href={ROUTES.privacy} {...V}>{ENQUIRY.policyLink}</TLink>
                      </label>
                      <div className="string-errors -mm -m-m validation" style={{ position: 'absolute', bottom: '-1.5em', left: '0' }} string-input="error[agreement]" {...V} />
                    </div>
                    <div className="button-wrap" style={{ '--l-delay': '7' } as CSSProperties} {...V}>
                      <BaseButton text={ENQUIRY.submit} big />
                    </div>
                  </form>
                </GridRow>
              </div>
            </div>
          </VTransition>,
          portal,
        )}
    </>
  );
}
