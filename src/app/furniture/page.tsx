import type { Metadata } from 'next';
import { BaseImage } from '@/components/base/Base';
import FurnitureCatalogue from '@/components/furniture/FurnitureCatalogue';
import FurnitureVisit from '@/components/furniture/FurnitureVisit';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';
import { CUSTOMISATION } from '@/content/marquis';

export const metadata: Metadata = pageMeta(
  'Furniture',
  'Signature luxury furniture by Marquis Manor — sofas, center tables, consoles and chairs, designed and manufactured in-house and made to order.',
);

// Furniture: opening photo, catalogue, craft, invitation. Pieces: PRODUCTS in content/marquis.ts.
// Styles: "Furniture" at the end of app.css.
export default function FurniturePage() {
  return (
    <main className="page mm-furniture">
      <section className="mm-furn-hero" string="" string-id="furniture-hero" data-header-color="light">
        <BaseImage fit className="photo" src="/images/marquis/collections/mask.webp" alt="Living room from the Mask collection" />
        <h1>Signature Pieces</h1>
        <p>Every piece is meticulously designed and manufactured entirely in-house.</p>
      </section>
      <FurnitureCatalogue />
      <section className="mm-furn-craft" string="" string-id="furniture-craft" data-header-color="light">
        <BaseImage fit className="photo" src="/images/marquis/studio/craftsmen.webp" alt="Artisans working timber by hand in a workshop" />
        <div>
          <h2>Luxury is in accuracy and moderation.</h2>
          <p>We do not believe in wastefulness or volume production; we strive for excellence in details. Each curve is carefully designed, each texture premeditated and each finish finished to the utmost degree.</p>
          <p>{CUSTOMISATION}</p>
        </div>
      </section>
      <FurnitureVisit />
      <MainFooter home id="objects" scope="data-v-e734a846" />
    </main>
  );
}
