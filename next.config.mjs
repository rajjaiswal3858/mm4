/** @type {import('next').NextConfig} */
const nextConfig = {
  // StringTune mutates the DOM (split text, classes, CSS vars) outside React. StrictMode's
  // dev-only double mount would initialise canvases/observers twice, so it is disabled.
  reactStrictMode: false,
  poweredByHeader: false,
  devIndicators: false,
  images: { unoptimized: true },
  // Files in /public get no browser caching by default. Names are not hashed, so keep them a day and
  // refresh in the background for a month after that.
  async headers() {
    return ['images', 'catalogue', 'models', 'videos', 'fonts'].map((dir) => ({
      source: `/${dir}/:path*`,
      headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=2592000' }],
    }));
  },
  // Routes were renamed to the Marquis Manor information architecture; keep the old paths working.
  async redirects() {
    return [
      { source: '/places', destination: '/collections', permanent: true },
      { source: '/objects', destination: '/furniture', permanent: true },
      { source: '/people', destination: '/team', permanent: true },
      { source: '/imagine-possible-policy', destination: '/privacy-policy', permanent: true },
      // Paths used by themarquismanor.com
      { source: '/about-us', destination: '/about', permanent: true },
      { source: '/company', destination: '/about', permanent: true },
    ];
  },
};
export default nextConfig;
