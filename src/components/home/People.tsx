// Home › "Shaped by Creative Minds" (People.vue, scope data-v-95ef3e57) — static markup; motion comes from
// StringTune parallax/progress attributes and the original CSS.
import { BaseImage, GridRow } from '../base/Base';

const S = 'data-v-95ef3e57';
const V = { [S]: '' };

export default function People({ scope }: { scope: string }) {
  return (
    <section className="c-people" string="" string-repeat="" string-id="people" data-header-color="light" {...{ [scope]: '' }} {...V}>
      <GridRow scope={S}>
        <span className="underlay" string="parallax" string-parallax="0.4" {...V} />
        <span className="-h4 -m-h6 title" {...V}>
          <span {...V}>Shaped</span>
          <span {...V}>by</span>
          <span {...V}>Creative Minds…</span>
        </span>
        <span className="-lrg tt-stone" {...V}>Studio</span>
        <span className="window -l" {...V} />
        <span className="window -mid" {...V} />
        <span className="window -r" {...V} />
        <div className="arch" string="progress" {...V}>
          <div className="arch-inner" {...V}>
            <BaseImage scope={S} decoding="async" fit src="/images/marquis/scenes/nova-dining.webp" alt="Dining and living space designed by Marquis Manor" />
          </div>
        </div>
        <p className="-h4 -m-h6 caption" string="split" string-split="line" {...V}>
          Our in-house team brings purpose, creativity, and mastery to every space, ensuring timeless elegance and bespoke beauty in every detail.
        </p>
        <p className="tt-ending -p-hp -m-m" string="split" string-split="line" {...V}>
          At Marquis Manor, luxury is never incidental — it’s a deliberate art form.
        </p>
      </GridRow>
      <svg className="people-path-a" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="people-path-gradient-a" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#f1eade00" {...V} />
          <stop offset=".2" stopColor="#f1eade60" {...V} />
          <stop offset=".5" stopColor="#7b513660" {...V} />
          <stop offset="1" stopColor="#15141500" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#people-path-gradient-a)" strokeWidth="1" d="M391,1080c533,-213.639 762.617,-1236.726 600,-1059.474c-52,56.68 -80,416.378 59,621.297" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
      <svg className="people-path-b" viewBox="0 0 1440 1080" preserveAspectRatio="none" {...V}>
        <linearGradient id="people-path-gradient-b" x1="0" y1="0" x2="0" y2="1" {...V}>
          <stop offset="0" stopColor="#f1eade00" {...V} />
          <stop offset=".2" stopColor="#f1eade60" {...V} />
          <stop offset=".5" stopColor="#7b513660" {...V} />
          <stop offset="1" stopColor="#15141500" {...V} />
        </linearGradient>
        <path fill="none" stroke="url(#people-path-gradient-b)" strokeWidth="1" d="M836.307,0c1034,233.182 -557,564.545 -581,422.727c-13.724,-81.094 436,163.636 689,55.909c253,-107.727 -632,84.545 -396,601.364" vectorEffect="non-scaling-stroke" {...V} />
      </svg>
    </section>
  );
}
