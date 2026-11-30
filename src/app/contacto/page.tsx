import { PageHero } from '@/layouts/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { ContactDetails } from '@/components/ContactDetails';
import { MapEmbed } from '@/components/MapEmbed';
import { locations } from '@/data/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contacto y pedidos de gasóleo | Combustibles Fiel',
  description:
    'Pida su gasóleo a domicilio: teléfono 916 165 576, info@combustiblesfiel.com. Oficinas en Móstoles (Madrid) y estación en Villarrobledo (Albacete).',
  path: '/contacto',
});

export default function ContactoPage() {
  return (
    <>
      <PageHero
        title="Contacto y solicitud de suministro"
        lead="Llámenos o envíenos el formulario. Le responderemos con el precio y la fecha de entrega sin compromiso."
        eyebrow="Contacto"
        crumbs={[{ label: 'Contacto', href: '/contacto' }]}
      />
      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[1fr_1.45fr]">
          <div>
            <h2 className="mb-6 text-2xl font-extrabold">Datos de contacto</h2>
            <ContactDetails />
          </div>
          <div id="formulario" className="scroll-mt-32">
            <h2 className="mb-6 text-2xl font-extrabold">Solicite información o suministro</h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="section bg-mist" aria-labelledby="mapas">
        <div className="container">
          <h2 id="mapas" className="h2 mb-10">
            Dónde estamos
          </h2>
          <div className="grid gap-8 md:grid-cols-2">
            {locations.map((l) => (
              <div key={l.id}>
                <h3 className="mb-1 text-lg font-bold">{l.name}</h3>
                <p className="mb-4 text-ink-soft">
                  {l.street}, {l.postalCode} {l.city} ({l.province})
                </p>
                <MapEmbed query={l.mapQuery} title={`Mapa: ${l.name}`} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
