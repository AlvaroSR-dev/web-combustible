/** @type {import('next').NextConfig} */

// STATIC_EXPORT=true genera una web estática en /out (GitHub Pages). Sin esa variable, la web completa
// con servidor Node: API del formulario (SMTP), redirecciones 301 y cabeceras de seguridad.
const isStatic = process.env.STATIC_EXPORT === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const serverConfig = {
  // Redirecciones 301 de las URLs antiguas (combustiblesfiel.com y rutas heredadas).
  // Las URLs de las páginas locales y de la página BP de combustiblesfiel.es se conservan tal cual.
  // En la versión estática se generan como páginas HTML (scripts/static-redirects.mjs).
  async redirects() {
    return (await import('./redirects.mjs')).default.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ];
  },
};

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  ...(isStatic
    ? { output: 'export', trailingSlash: true, basePath, images: { unoptimized: true } }
    : { trailingSlash: false, images: { formats: ['image/avif', 'image/webp'] }, ...serverConfig }),
};

export default nextConfig;
