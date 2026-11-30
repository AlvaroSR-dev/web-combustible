import { LegalPage } from '@/layouts/LegalPage';
import { company } from '@/data/company';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Política de privacidad | Combustibles Fiel',
  description: 'Información sobre el tratamiento de datos personales en la web de Combustibles Fiel, S.L.',
  path: '/politica-de-privacidad',
});

export default function Page() {
  const o = company.registeredOffice;
  return (
    <LegalPage title="Política de privacidad" path="/politica-de-privacidad">
      <h2>1. Responsable del tratamiento</h2>
      <ul>
        <li>{company.legalName}</li>
        <li>CIF: {company.cif}</li>
        <li>
          Dirección: {o.street}, {o.postalCode} {o.city} ({o.province})
        </li>
        <li>
          Email: <a href={`mailto:${company.email}`}>{company.email}</a>
        </li>
        <li>
          Teléfono: <a href={company.phone.href}>{company.phone.display}</a>
        </li>
      </ul>
      <h2>2. Qué datos tratamos y para qué</h2>
      <p>
        Mediante el formulario de contacto recogemos su nombre, teléfono, correo electrónico, tipo de suministro, localidad y el mensaje que nos
        envíe. Los usamos únicamente para responder a su solicitud, darle presupuesto y, si lo contrata, gestionar el suministro.
      </p>
      <h2>3. Base legal</h2>
      <p>
        La base legal es su consentimiento, que da al enviar el formulario, y la aplicación de medidas precontractuales a petición suya (artículo
        6.1.a y 6.1.b del Reglamento General de Protección de Datos).
      </p>
      <h2>4. Conservación</h2>
      <p>
        Conservaremos sus datos el tiempo necesario para atender su solicitud y, si se convierte en cliente, durante la relación comercial y los
        plazos legales que correspondan.
      </p>
      <h2>5. Destinatarios</h2>
      <p>
        No cedemos sus datos a terceros, salvo por obligación legal. El envío del formulario se gestiona a través de nuestro proveedor de correo
        electrónico, que actúa como encargado del tratamiento.
      </p>
      <h2>6. Sus derechos</h2>
      <p>
        Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad escribiendo a{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a> o a la dirección postal indicada. Puede retirar su consentimiento en cualquier
        momento. Si considera que no hemos atendido correctamente sus derechos, puede reclamar ante la Agencia Española de Protección de Datos
        (www.aepd.es).
      </p>
      <h2>7. Seguridad</h2>
      <p>Aplicamos medidas técnicas y organizativas adecuadas para proteger sus datos. Este sitio web se sirve mediante conexión cifrada (HTTPS).</p>
    </LegalPage>
  );
}
