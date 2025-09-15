// Processed by Backstage Scaffolder (Nunjucks)
// Ensure the repo name is a safe slug for URLs (lowercase, hyphens)
const repoName = "{{ values.name | lower | replace(' ', '-') }}";
const basePath = `/${repoName}`;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // produce a static export into ./out
  output: 'export',

  // serve under https://<owner>.github.io/<repoName>/
  basePath,
  assetPrefix: `${basePath}/`,

  images: {
    // disable Next's image optimization for static hosting
    unoptimized: true,
  },

  // ensure URLs end with /index.html for Pages compatibility
  trailingSlash: true,

  // keep custom routes empty to avoid path-to-regexp errors during export
  async rewrites() { return []; },
  async redirects() { return []; },
  async headers() { return []; },
};

module.exports = nextConfig;
