// About › opening: title and globe on the left, the three chapters stepping up along a line on the right.
import { CSSProperties } from 'react';
import { ABOUT } from '@/content/marquis';
import { BaseImage } from '../base/Base';
import AntiqueGlobe from '../home/AntiqueGlobe';

export default function AboutLedger() {
  return (
    <section className="mm-ledger" string="" string-id="about-ledger" data-header-color="dark">
      <div className="intro">
        <div className="-a-to-top" string="">
          <h1>
            {ABOUT.title.map((w) => <span key={w}>{w} </span>)}
          </h1>
          <p className="eyebrow">{ABOUT.eyebrow}</p>
          <p className="lead">{ABOUT.lead}</p>
        </div>
        <AntiqueGlobe className="ledger-globe" />
      </div>
      <ol className="steps">
        {ABOUT.chapters.map((c, i) => (
          <li key={c.key} className="-a-to-top" string="" style={{ '--step': i, '--l-delay': 0.15 * (i + 1) } as CSSProperties}>
            {i > 0 && (
              <svg className="riser" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,100 H62 C80,100 72,0 90,0 H100" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
              </svg>
            )}
            <BaseImage fit={!c.thumb.cutout} className={c.thumb.cutout ? 'thumb -cut' : 'thumb'} src={c.thumb.src} alt={c.thumb.alt} />
            <span className="dot" aria-hidden="true" />
            <span className="chapter">Chapter {c.numeral} —</span>
            <h2>{c.title}</h2>
            <p>{c.short}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
