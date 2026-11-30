import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/company';

export const dynamic = 'force-static';
import { services } from '@/data/services';
import { localities } from '@/data/localities';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    entry('/', 1, 'weekly'),
    entry('/empresa', 0.7),
    entry('/servicios', 0.9),
    ...services.map((s) => entry(s.path, 0.9)),
    entry('/productos', 0.8),
    entry('/producto/colaboracion-bp-oil-espana', 0.7),
    entry('/flota', 0.7),
    entry('/zonas-de-distribucion', 0.8),
    ...localities.map((l) => entry(l.path, 0.8)),
    entry('/contacto', 0.8),
    entry('/es/blog/razones-para-elegir-una-calefaccion-que-funcione-a-gasoil', 0.5),
    entry('/aviso-legal', 0.2, 'yearly'),
    entry('/politica-de-privacidad', 0.2, 'yearly'),
    entry('/politica-de-cookies', 0.2, 'yearly'),
  ];
}
