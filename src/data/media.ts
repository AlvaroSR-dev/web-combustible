import type { Illustration } from './services';
import { asset } from './company';

// Ilustraciones vectoriales creadas para el proyecto. Para usar fotografías reales,
// sustituir aquí la ruta por la foto optimizada (ver docs/IMAGENES.md).
export const illustrationSrc: Record<Illustration, string> = {
  heating: asset('/images/gasoleo-calefaccion.svg'),
  automotive: asset('/images/gasoleo-automocion.svg'),
  agri: asset('/images/gasoleo-agricola.svg'),
  industry: asset('/images/suministro-empresas.svg'),
  wood: asset('/images/lena-pellets.svg'),
  truck: asset('/images/flota-cisternas.svg'),
};

export const media = {
  hero: asset('/images/hero-camion-cisterna.svg'),
  fleet: asset('/images/flota-cisternas.svg'),
  company: asset('/images/empresa-base.svg'),
};
