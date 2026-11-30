import Link from 'next/link';
import { PageHero } from '@/layouts/PageHero';
import { ContentWithAside } from '@/layouts/ContentWithAside';
import { CtaBand } from '@/components/CtaBand';
import { JsonLd } from '@/components/JsonLd';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { ORG_ID } from '@/lib/schema';

// URL original del blog conservada. El texto original no pudo recuperarse; este artículo es una redacción nueva.
const path = '/es/blog/razones-para-elegir-una-calefaccion-que-funcione-a-gasoil';

export const metadata = buildMetadata({
  title: 'Gasóleo de calefacción a domicilio en Brunete: sus ventajas',
  description:
    'Razones para elegir una calefacción que funcione con gasóleo: autonomía, servicio a domicilio y control del consumo. Combustibles Fiel, reparto en Brunete y zona oeste.',
  path,
});

export default function BlogPost() {
  return (
    <>
      <PageHero
        title="Razones para elegir una calefacción que funcione con gasóleo"
        lead="Si vive en Brunete o en otra localidad de la zona oeste de Madrid, la calefacción de gasóleo con suministro a domicilio tiene ventajas que conviene conocer."
        eyebrow="Blog"
        crumbs={[{ label: 'Blog: calefacción de gasóleo', href: path }]}
      />
      <ContentWithAside
        links={[
          { href: '/es/gasoleo-calefaccion-a-domicilio-brunete', label: 'Gasóleo de calefacción en Brunete' },
          { href: '/servicios/gasoleo-calefaccion', label: 'Gasóleo para calefacción' },
          { href: '/flota', label: 'Nuestra flota' },
        ]}
      >
        <article className="prose-fiel">
          <h2>1. Su propia reserva de energía</h2>
          <p>
            Con una caldera de gasóleo, el combustible se guarda en un depósito en su casa. No depende de que llegue una red de gas a su calle,
            algo frecuente en urbanizaciones y zonas residenciales alejadas de los núcleos urbanos.
          </p>
          <h2>2. Usted decide cuándo y cuánto compra</h2>
          <p>
            El depósito le permite elegir el momento de comprar y la cantidad. Puede llenarlo antes del invierno o pedir solo lo que necesite en
            cada momento.
          </p>
          <h2>3. Un combustible específico para calefacción</h2>
          <p>
            El gasóleo C es el tipo de gasóleo indicado para las calefacciones. Tiene una fiscalidad propia para este uso, por lo que resulta más
            económico que el gasóleo A de los vehículos.
          </p>
          <h2>4. Control de lo que recibe</h2>
          <p>
            Las cisternas de reparto llevan contadores que miden los litros servidos. En Combustibles Fiel trabajamos con contadores analógicos
            homologados, para que sepa exactamente cuánto gasóleo entra en su depósito.
          </p>
          <h2>5. Servicio a domicilio, sin desplazamientos</h2>
          <p>
            El gasóleo de calefacción se lo llevamos a casa. En Brunete y alrededores repartimos con nuestros camiones desde Móstoles y llegamos a
            cualquier destino de nuestra zona en menos de 24 horas.
          </p>
          <h2>¿Necesita gasóleo de calefacción en Brunete?</h2>
          <p>
            Consulte nuestra página de <Link href="/es/gasoleo-calefaccion-a-domicilio-brunete">gasóleo de calefacción a domicilio en Brunete</Link>{' '}
            o <Link href="/contacto#formulario">pida presupuesto sin compromiso</Link>.
          </p>
        </article>
      </ContentWithAside>
      <CtaBand />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: 'Razones para elegir una calefacción que funcione con gasóleo',
          mainEntityOfPage: absoluteUrl(path),
          inLanguage: 'es-ES',
          author: { '@id': ORG_ID },
          publisher: { '@id': ORG_ID },
          image: absoluteUrl('/og-image.png'),
        }}
      />
    </>
  );
}
