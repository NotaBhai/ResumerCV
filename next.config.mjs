/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Legacy builder route -> keyword-rich URL (301)
      {
        source: '/builder',
        destination: '/free-resume-builder',
        permanent: true,
      },
      // Legacy ATS checker route -> keyword-rich URL (301)
      {
        source: '/ats-checker',
        destination: '/free-ats-scanner',
        permanent: true,
      },
      // Resume Roast variant routes -> canonical /roast-my-resume (301)
      {
        source: '/resume-roast',
        destination: '/roast-my-resume',
        permanent: true,
      },
      {
        source: '/ai-resume-roast',
        destination: '/roast-my-resume',
        permanent: true,
      },
      // Legacy templates index -> keyword-rich URL (301)
      {
        source: '/templates',
        destination: '/ats-friendly-resume-templates',
        permanent: true,
      },
      // Legacy individual template pages -> keyword-rich URL (301)
      {
        source: '/templates/:role',
        destination: '/ats-friendly-resume-templates/:role',
        permanent: true,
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