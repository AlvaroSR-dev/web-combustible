import type { Metadata, Viewport } from 'next';
import '@/styles/globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { MobileContactBar } from '@/components/MobileContactBar';
import { CookieConsent } from '@/components/CookieConsent';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL, asset, company } from '@/data/company';
import { organizationSchema } from '@/lib/schema';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${company.name} | Gasóleo a domicilio en Madrid y Castilla-La Mancha`, template: `%s` },
  description: company.description,
  applicationName: company.name,
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: asset('/favicon.ico'), sizes: 'any' },
      { url: asset('/favicon-32.png'), type: 'image/png', sizes: '32x32' },
      { url: asset('/icon-192.png'), type: 'image/png', sizes: '192x192' },
    ],
    apple: asset('/apple-touch-icon.png'),
  },
};

export const viewport: Viewport = { themeColor: '#12365B', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy focus:shadow-lift">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <MobileContactBar />
        <CookieConsent />
        <JsonLd data={organizationSchema()} />
      </body>
    </html>
  );
}
