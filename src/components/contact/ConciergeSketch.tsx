'use client';

// Contact › the drafting table. An armchair draws itself in fine lines; every form field the visitor fills
// upholsters one part of it, and their name and city appear on the drawing's title plate.
// Styles: "Contact › Drafting table" in app.css.
import { CSSProperties, useEffect, useState } from 'react';
import { CONCIERGE, SITE } from '@/content/marquis';

type Values = Record<string, string>;

const LEG = 'M92 316 L99 384 H107 L114 316 Z';
const ARM = 'M98 214 C70 206 54 226 58 262 L66 316 H112 V250 C112 232 110 220 98 214 Z';
// Each part is coloured once its form field is valid. The mirrored halves share one path.
const PARTS = [
  { field: 'email', tone: 'velvet', d: ['M98 214 C60 128 104 72 134 70 C146 48 214 48 226 70 C256 72 300 128 262 214 L248 246 H112 Z'] },
  { field: 'message', tone: 'deep', d: ['M112 276 H248 V316 H112 Z'] },
  { field: 'name', tone: 'cream', d: ['M124 240 H236 C250 240 254 247 254 258 C254 270 250 276 236 276 H124 C110 276 106 270 106 258 C106 247 110 240 124 240 Z'] },
  { field: 'city', tone: 'velvet', d: [ARM], mirror: true },
  { field: 'phone', tone: 'gold', d: [LEG], mirror: true },
];
// Channels of the back, fanning out from the seat; then seams.
const SEAMS = ['M180 240 V54', 'M164 240 C154 180 146 110 150 60', 'M196 240 C206 180 214 110 210 60', 'M148 240 C128 190 108 130 116 84', 'M212 240 C232 190 252 130 244 84', 'M112 296 H248'];
const FLIP = 'matrix(-1 0 0 1 360 0)';

export default function ConciergeSketch() {
  const [values, setValues] = useState<Values>({});

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('.mm-concierge-form');
    if (!form) return;
    const read = () => {
      const next: Values = {};
      form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[name]').forEach((f) => {
        if (f.value.trim() && f.validity.valid) next[f.name] = f.value.trim();
      });
      setValues(next);
    };
    const cleared = () => setTimeout(read);
    read(); // the browser may have kept what was typed before
    form.addEventListener('input', read);
    form.addEventListener('change', read);
    form.addEventListener('reset', cleared);
    return () => {
      form.removeEventListener('input', read);
      form.removeEventListener('change', read);
      form.removeEventListener('reset', cleared);
    };
  }, []);

  const line = (d: string, order: number, className = 'ln', transform?: string) => (
    <path key={`${d}${transform ?? ''}`} className={className} d={d} pathLength={1} transform={transform} style={{ '--o': order } as CSSProperties} />
  );
  const { note, plate } = CONCIERGE.sketch;

  return (
    <div className="sketch -a-to-top" string="" aria-hidden="true">
      <svg viewBox="30 30 300 390">
        {/* Construction lines */}
        <path className="guide" d="M180 34 V410 M40 316 H320 M40 240 H320 M66 40 V410 M294 40 V410" />
        {PARTS.map((p, i) => (
          <g key={p.field}>
            {[undefined, ...(p.mirror ? [FLIP] : [])].map((t) => (
              <g key={t ?? 'a'} transform={t}>
                {p.d.map((d) => <path key={d} className={`fill -${p.tone}${values[p.field] ? ' -on' : ''}`} d={d} />)}
                {p.d.map((d) => line(d, i * 2))}
              </g>
            ))}
            {i === 0 && SEAMS.slice(0, 5).map((d, n) => line(d, 3 + n, 'ln -seam'))}
            {i === 1 && line(SEAMS[5], 8, 'ln -seam')}
          </g>
        ))}
        {/* Measure */}
        {line('M66 402 H294 M66 396 V408 M294 396 V408', 10, 'ln -gold')}
      </svg>
      <dl>
        {(['name', 'city'] as const).map((k) => (
          <div key={k}><dt>{plate[k][0]}</dt><dd className={values[k] ? '-on' : undefined}>{values[k] || plate[k][1]}</dd></div>
        ))}
        <div><dt>{plate.maker}</dt><dd className="-on">{SITE.name}</dd></div>
      </dl>
      <p>{note}</p>
    </div>
  );
}
