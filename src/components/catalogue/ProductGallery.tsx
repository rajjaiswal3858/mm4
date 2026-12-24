'use client';

// Product page › photos: a large one with thumbnails. The large photo opens at full resolution.
import { useState } from 'react';
import Photo, { photoUrl } from './Photo';
import { useDialog } from './useDialog';

export default function ProductGallery({ slug, name, images }: { slug: string; name: string; images: number[][] }) {
  const [at, setAt] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useDialog();
  const step = (by: number) => setAt((i) => (i + by + images.length) % images.length);
  if (!images.length) return <div className="mm-gallery"><div className="main -none">Photograph on request</div></div>;

  return (
    <div className="mm-gallery">
      <button type="button" className="main" aria-label={`Enlarge photo ${at + 1} of ${images.length}`} onClick={() => { setZoomed(true); dialog.open(); }}>
        <Photo key={at} slug={slug} n={images[at][2]} width={images[at][0]} alt={`${name}, photo ${at + 1}`} sizes="(min-width: 1024px) 52vw, 100vw" eager />
      </button>
      {images.length > 1 && (
        <div className="thumbs" role="group" aria-label="Photos">
          {images.map((img, i) => (
            <button key={i} type="button" aria-label={`Photo ${i + 1}`} aria-pressed={i === at} onClick={() => setAt(i)}>
              <img src={photoUrl(slug, img[2], 960)} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
      <dialog {...dialog.props} className="mm-dialog -photo" aria-label={`${name}, large photo`} onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        <div className="in">
          {zoomed && <img key={at} src={photoUrl(slug, images[at][2])} width={images[at][0]} height={images[at][1]} alt={`${name}, photo ${at + 1}`} />}
          <button type="button" className="close" onClick={dialog.close}>Close</button>
          {images.length > 1 && (
            <div className="steps">
              <button type="button" onClick={() => step(-1)}>Previous</button>
              <span>{at + 1} / {images.length}</span>
              <button type="button" onClick={() => step(1)}>Next</button>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
}
