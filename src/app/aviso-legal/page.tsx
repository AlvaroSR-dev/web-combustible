import Link from 'next/link';
import { LegalPage } from '@/layouts/LegalPage';
import { company, SITE_URL } from '@/data/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({ title: 'Aviso legal | Combustibles Fiel', description: 'Aviso legal del sitio web de Combustibles Fiel, S.L.', path: '/aviso-legal' });

export default function Page() {
  const o = company.registeredOffice;
  return (
    <LegalPage title="Aviso legal" path="/aviso-legal">
      <h2>1. Datos identificativos</h2>
      <p>
        En cumplimiento de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que
        este sitio web ({SITE_URL}) pertenece a:
      </p>
      <ul>
        <li>Titular: {company.legalName}</li>
        <li>CIF: {company.cif}</li>
        <li>
          Domicilio social: {o.street}, {o.postalCode} {o.city} ({o.province})
        </li>
        <li>
          Teléfono: <a href={company.phone.href}>{company.phone.display}</a>
        </li>
        <li>
          Correo electrónico: <a href={`mailto:${company.email}`}>{company.email}</a>
        </li>
      </ul>
      <h2>2. Objeto</h2>
      <p>
        Este sitio web informa sobre los servicios de distribución de gasóleo y otros combustibles de {company.legalName} y permite a los usuarios
        ponerse en contacto con la empresa.
      </p>
      <h2>3. Condiciones de uso</h2>
      <p>
        El acceso a este sitio web es gratuito y supone la aceptación de este aviso legal. El usuario se compromete a hacer un uso adecuado de los
        contenidos y a no emplearlos para actividades ilícitas o contrarias a la buena fe.
      </p>
      <h2>4. Propiedad intelectual e industrial</h2>
      <p>
        Los contenidos, textos, diseños e ilustraciones de este sitio son propiedad de {company.legalName} o se usan con autorización. Queda
        prohibida su reproducción sin permiso. Las marcas de terceros que se citan, como BP, pertenecen a sus respectivos titulares.
      </p>
      <h2>5. Responsabilidad</h2>
      <p>
        {company.legalName} no se hace responsable de los daños derivados del mal uso del sitio ni de los contenidos de sitios externos enlazados.
        La información sobre precios y plazos debe confirmarse siempre con la empresa antes de contratar.
      </p>
      <h2>6. Protección de datos y cookies</h2>
      <p>
        El tratamiento de los datos personales se explica en la <Link href="/politica-de-privacidad">política de privacidad</Link>, y el uso de
        cookies, en la <Link href="/politica-de-cookies">política de cookies</Link>.
      </p>
      <h2>7. Legislación aplicable</h2>
      <p>Este aviso legal se rige por la legislación española.</p>
    </LegalPage>
  );
}
