// A catalogue photo. The browser picks the copy that covers the screen's real pixels, up to the full original.
type Props = { slug: string; n?: number; alt: string; sizes: string; width?: number; eager?: boolean };

export const photoUrl = (slug: string, n = 1, size?: 960 | 1920) => `/catalogue/${slug}/${n}${size ? `-${size}` : ''}.webp`;

export default function Photo({ slug, n = 1, alt, sizes, width, eager }: Props) {
  const full = width && width > 1920 ? `, ${photoUrl(slug, n)} ${width}w` : '';
  return (
    <img
      srcSet={`${photoUrl(slug, n, 960)} 960w, ${photoUrl(slug, n, 1920)} 1920w${full}`}
      sizes={sizes}
      src={photoUrl(slug, n, 960)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
