import type { Metadata } from 'next';
import { SITE_URL, company } from '@/data/company';

type MetaInput = { title: string; description: string; path: string; image?: string; noindex?: boolean };

/** Metadatos individuales por página: title, description, canonical y Open Graph. */
export function buildMetadata({ title, description, path, image = '/og-image.png', noindex }: MetaInput): Metadata {
  const url = `${SITE_URL}${path === '/' ? '' : path}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const hideFromSearch = noindex || process.env.NEXT_PUBLIC_NOINDEX === 'true';
  return {
    title,
    description,
    alternates: { canonical: url || SITE_URL },
    openGraph: {
      type: 'website',
      locale: 'es_ES',
      siteName: company.name,
      url: url || SITE_URL,
      title,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${company.name}: distribución de gasóleo` }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [imageUrl] },
    robots: hideFromSearch ? { index: false, follow: true } : undefined,
  };
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;
