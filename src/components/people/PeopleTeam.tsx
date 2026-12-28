'use client';

// Team › "The Architects of Enduring Elegance" — the in-house team and studio strengths from
// themarquismanor.com/team. New section (no counterpart in the original design), styled in app.css (.mm-team):
// the creative director with her portrait, the rest of the team as a roster that opens one person at a time
// beside an arch carrying their initial, then the studio's strengths.
import { useEffect, useRef, useState } from 'react';
import { STUDIO_STRENGTHS, TEAM } from '@/content/marquis';

const two = (n: number) => String(n).padStart(2, '0');
const [LEAD, ...ROSTER] = TEAM;

export default function PeopleTeam() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const person = ROSTER[active];

  // Blocks rise into place as they come on screen (app.css: .mm-team .rise).
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        (e.target as HTMLElement).style.setProperty('--d', `${Math.min(i, 6) * 0.09}s`);
        e.target.classList.add('-in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    root.current!.querySelectorAll('.rise').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="c-team mm-team" string="" string-repeat="" string-id="people-team" string-enter-vp="top" data-header-color="light" data-v-59f76b32="">
      <header className="head">
        <p className="eyebrow rise">The Studio — {two(TEAM.length)} minds, one atelier</p>
        <h2 className="rise">The Architects of <em>Enduring Elegance</em></h2>
        <p className="lead rise">Luxury with intention. Our in-house team brings purpose, creativity, and mastery to every space.</p>
      </header>

      <article className="director rise">
        <div className="portrait">
          <img src="/images/marquis/studio/shruti-sodhi.webp" alt={`${LEAD.name}, ${LEAD.role} of Marquis Manor`} loading="lazy" decoding="async" />
        </div>
        <div className="words">
          <p className="no">N° 01</p>
          <p className="role">{LEAD.role}</p>
          <h3>{LEAD.name}</h3>
          <p className="bio">{LEAD.bio}</p>
        </div>
      </article>

      <div className="roster">
        {/* The arch shows the person whose row is open. */}
        <div className="plate rise" aria-hidden="true">
          <span key={person.name} className="initial">{person.name[0]}</span>
          <span key={`${person.name}-role`} className="who">{person.role}</span>
          <span className="count">{two(active + 2)} / {two(TEAM.length)}</span>
        </div>
        <ul>
          {ROSTER.map((m, i) => (
            <li key={m.name} className={i === active ? 'rise -on' : 'rise'} onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(i); }}>
              <h3>
                <button type="button" aria-expanded={m.bio ? i === active : undefined} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                  <span className="no">{two(i + 2)}</span>
                  <span className="name">{m.name}</span>
                  <span className="role">{m.role}</span>
                  <i className="mark" />
                </button>
              </h3>
              {m.bio && <div className="bio"><p>{m.bio}</p></div>}
            </li>
          ))}
        </ul>
      </div>

      <div className="studio">
        <figure className="rise"><img src="/images/marquis/studio/craftsmen.webp" alt="Makers at work in the Marquis Manor workshop" loading="lazy" decoding="async" /></figure>
        <div>
          <h2 className="rise">The Power of a Fully In-House Design Studio</h2>
          <ol>
            {STUDIO_STRENGTHS.map((s, i) => (
              <li key={s.title} className="rise">
                <span className="no">{two(i + 1)}</span>
                <span className="title">{s.title}</span>
                <span className="text">{s.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
