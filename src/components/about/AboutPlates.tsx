// About › opening: the title on the left, the three chapters as drawing sheets on the right. Each sheet's frame
// and plan are drawn in line by line as it comes into view, then its photo is revealed.
// Styles: "About › Plates" in app.css (the title block and the sculpture: "About › Dial").
import { CSSProperties } from 'react';
import { ABOUT } from '@/content/marquis';
import { BaseImage } from '../base/Base';

type Plan = { lines: string[]; dashes: string[]; notes?: { text: string; at: string }[]; over?: string[] };
// One drawing per sheet, in units of a sheet 575 wide. `lines` are traced, `dashes` fade in, `over` lies on the photo.
const PLANS: Plan[] = [
  { // A panelled double door under an arch
    lines: [
      'M90 393V140a110 110 0 0 1 220 0V393', 'M103 393V140a97 97 0 0 1 194 0V393', 'M109 393V140a91 91 0 0 1 182 0V393',
      'M78 393H310M109 134H291M109 141H291M197 141V393M203 141V393',
      'M119 155h68v132h-68zM125 161h56v120h-56zM119 306h68v70h-68zM125 312h56v58h-56z',
      'M213 155h68v132h-68zM219 161h56v120h-56zM213 306h68v70h-68zM219 312h56v58h-56z',
      'M192 268v36M208 268v36',
      'M66 28V393M58 28H190M58 393H76M62 36l4-8 4 8M62 385l4 8 4-8', 'M205 134L300 38H318',
    ],
    dashes: ['M200 8V420'],
    notes: [{ text: 'R: 1200mm', at: 'translate(325 44)' }, { text: 'H: 3400mm', at: 'translate(56 262) rotate(-90)' }],
  },
  { // A wardrobe beside the arch
    lines: [
      'M45 430V184a167 167 0 0 1 334 0V430Z',
      'M305 87H499V97H305zM312 97V335M492 97V335M312 335H492V343H312M484 343l4 24h7l-3-24',
      'M402 97V252M412 107H464V244H412zM470 97V252M476 97V252M312 252H492M312 257H492M312 296H492',
      'M394 172v26M410 172v26M431 277h27M431 313h27',
      'M305 63H499M305 54v28M499 54v28M313 59l-8 4 8 4M491 59l8 4-8 4',
      'M521 87V252M511 87h20M511 252h20M521 258V367M511 258h20M511 367h20M517 95l4-8 4 8M517 244l4 8 4-8M517 359l4 8 4-8',
      'M379 367H500M379 391H499M499 382v18M491 387l8 4-8 4',
    ],
    dashes: [],
  },
  { // The arch and its axes
    lines: [
      'M101 412V200.500a183.500 183.500 0 0 1 367 0V412', 'M106 412V200.500a178.500 178.500 0 0 1 357 0V412',
      'M486 226V412M476 226h20M476 412h20M482 404l4 8 4-8', 'M117 430H451M117 420v20M451 420v20M125 426l-8 4 8 4M443 426l8 4-8 4',
      'M464 24l11 11-11 11-11-11z',
    ],
    dashes: ['M400 35H484', 'M464 16V108', 'M78 226H136M430 226H476'],
    over: ['M284.500 -4V452'],
  },
];

const Drawing = ({ plan, className }: { plan: Pick<Plan, 'lines' | 'dashes' | 'notes'>; className: string }) => (
  <svg className={className} viewBox="0 0 575 480" aria-hidden="true">
    {plan.lines.map((d, n) => <path key={d} className="ln" d={d} pathLength={1} style={{ '--n': n } as CSSProperties} />)}
    {plan.dashes.map((d) => <path key={d} className="dash" d={d} />)}
    {plan.notes?.map((t) => <text key={t.text} transform={t.at}>{t.text}</text>)}
  </svg>
);

export default function AboutPlates() {
  return (
    <section className="mm-dial -plates" string="" string-id="about-plates" data-header-color="dark">
      <svg className="flow" viewBox="0 0 1600 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M330 130C450 80 690 60 725 236C700 400 650 510 560 567C440 640 430 750 500 810C560 850 640 800 746 754C900 690 1000 580 1206 496C1350 440 1500 470 1610 530" pathLength={1} />
      </svg>
      <div className="intro -a-to-top" string="">
        <p className="eyebrow">{ABOUT.eyebrow}</p>
        <h1 aria-label={ABOUT.title.join(' ')}>
          <span>{ABOUT.title[0]}</span> <span>{ABOUT.title.slice(1).join(' ')}</span>
        </h1>
        <p className="lead">{ABOUT.lead}</p>
      </div>
      <img className="piece -a-to-top" string="" src="/images/marquis/about-sculpture.webp" alt="A small sculpture of limestone, bronze and timber" width={303} height={316} style={{ '--l-delay': '0.35' } as CSSProperties} />
      <ol className="plates">
        {ABOUT.chapters.map((c, i) => (
          <li key={c.key} className={`plate -${c.key} -a-to-top`} string="" style={{ '--l-delay': String(0.15 + i * 0.18), '--i': i } as CSSProperties}>
            <span className="corners" aria-hidden="true" />
            <p className="tag">0{i + 1} // Chapter {c.numeral} — {c.plate.name}</p>
            <h2>{c.plate.heading[0]} <br />{c.plate.heading[1]}</h2>
            <p className="short">{c.plate.text}</p>
            <div className="draw">
              <Drawing className="plan" plan={PLANS[i]} />
              <BaseImage fit className="shot" src={c.plate.photo.src} alt={c.plate.photo.alt} />
              {PLANS[i].over && <Drawing className="plan" plan={{ lines: [], dashes: PLANS[i].over }} />}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
