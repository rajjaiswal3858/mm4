import type { Metadata } from 'next';
import AboutChapters from '@/components/about/AboutChapters';
import AboutLedger from '@/components/about/AboutLedger';
import MainFooter from '@/components/layout/MainFooter';
import { pageMeta } from '@/components/policy/pageMeta';

export const metadata: Metadata = pageMeta(
  'About Us',
  'Marquis Manor, founded in Dubai, creates bespoke luxury furniture and turnkey interiors — timeless craftsmanship meets curated experiences.',
);

// About: "Chronicle of Craft". Copy: ABOUT in content/marquis.ts. Styles: "About › Chronicle" in app.css.
export default function AboutPage() {
  return (
    <main className="page mm-about">
      <AboutLedger />
      <AboutChapters />
      <MainFooter home id="about" scope="data-v-431658d2" />
    </main>
  );
}
