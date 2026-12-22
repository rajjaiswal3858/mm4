// About › the three chapters in full, photo and text changing sides.
import { ABOUT } from '@/content/marquis';
import { BaseImage } from '../base/Base';

export default function AboutChapters() {
  return (
    <section className="mm-chapters" string="" string-id="about-chapters" data-header-color="dark">
      {ABOUT.chapters.map((c) => (
        <article key={c.key}>
          <BaseImage fit className="photo" src={c.image.src} alt={c.image.alt} />
          <div className="text -a-to-top" string="">
            <span className="chapter">Chapter {c.numeral} —</span>
            <h2>{c.title}</h2>
            {c.text.map((p, i) => <p key={i} className={i === 0 ? 'first' : undefined}>{p}</p>)}
          </div>
        </article>
      ))}
    </section>
  );
}
