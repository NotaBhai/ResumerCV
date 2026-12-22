/** @type {import('next').NextConfig} */
const CANONICAL_ORIGIN = 'https://www.resumer.cv';
const NON_WWW_HOST = { type: 'host', value: 'resumer.cv' };

const nextConfig = {
  async redirects() {
    const legacyRoutes = [
      // Legacy builder route -> keyword-rich URL (301)
      { source: '/builder', destination: '/free-resume-builder' },
      // Legacy ATS checker route -> keyword-rich URL (301)
      { source: '/ats-checker', destination: '/free-ats-scanner' },
      // Resume Roast variant routes -> canonical /roast-my-resume (301)
      { source: '/resume-roast', destination: '/roast-my-resume' },
      { source: '/ai-resume-roast', destination: '/roast-my-resume' },
      // Legacy templates index -> keyword-rich URL (301)
      { source: '/templates', destination: '/ats-friendly-resume-templates' },
      // Legacy individual template pages -> keyword-rich URL (301)
      { source: '/templates/:role', destination: '/ats-friendly-resume-templates/:role' },
    ];

    return [
      // Non-www legacy routes -> single-hop 301 directly to canonical www final URL
      ...legacyRoutes.map((route) => ({
        source: route.source,
        has: [NON_WWW_HOST],
        destination: `${CANONICAL_ORIGIN}${route.destination}`,
        statusCode: 301,
      })),
      // Legacy routes on any host (e.g. www) -> single-hop 301 to final URL
      ...legacyRoutes.map((route) => ({
        source: route.source,
        destination: route.destination,
        statusCode: 301,
      })),
      // Non-www -> www single-hop 301 for homepage and every other path
      {
        source: '/',
        has: [NON_WWW_HOST],
        destination: `${CANONICAL_ORIGIN}/`,
        statusCode: 301,
      },
      {
        source: '/:path+',
        has: [NON_WWW_HOST],
        destination: `${CANONICAL_ORIGIN}/:path+`,
        statusCode: 301,
      },
    ];
  },
  async headers() {
    const noindexHeader = [{ key: 'X-Robots-Tag', value: 'noindex' }];
    return [
      {
        source: '/opengraph-image',
        headers: noindexHeader,
      },
      {
        source: '/opengraph-image-:hash',
        headers: noindexHeader,
      },
      {
        source: '/:path*/opengraph-image',
        headers: noindexHeader,
      },
      {
        source: '/:path*/opengraph-image-:hash',
        headers: noindexHeader,
      },
    ];
  },
  webpack: (config) => {
    // pdfjs-dist optionally requires "canvas" for Node environments, which we
    // never use for client-side PDF parsing. Stub it out to avoid build errors.
    config.resolve.alias = {
      ...config.resolve.alias,
      canvas: false,
    };
    return config;
  },
};

export default nextConfig;