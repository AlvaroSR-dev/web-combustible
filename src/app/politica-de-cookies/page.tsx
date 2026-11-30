import { LegalPage } from '@/layouts/LegalPage';
import { CookieSettingsButton } from '@/components/CookieSettingsButton';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Política de cookies | Combustibles Fiel',
  description: 'Qué cookies usa la web de Combustibles Fiel y cómo configurar sus preferencias.',
  path: '/politica-de-cookies',
});

export default function Page() {
  return (
    <LegalPage title="Política de cookies" path="/politica-de-cookies">
      <h2>¿Qué son las cookies?</h2>
      <p>
        Las cookies son pequeños archivos que un sitio web guarda en su navegador para recordar información sobre su visita.
      </p>
      <h2>Cookies que usamos</h2>
      <div className="not-prose -mx-1 mb-6 overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b-2 border-navy/15 text-navy">
              <th className="p-3">Cookie</th>
              <th className="p-3">Tipo</th>
              <th className="p-3">Finalidad</th>
              <th className="p-3">Duración</th>
            </tr>
          </thead>
          <tbody className="text-ink-soft">
            <tr className="border-b border-navy/10">
              <td className="p-3 font-mono">cf_consent</td>
              <td className="p-3">Propia, necesaria</td>
              <td className="p-3">Guarda su elección sobre las cookies.</td>
              <td className="p-3">180 días</td>
            </tr>
            <tr className="border-b border-navy/10">
              <td className="p-3">Cookies de Google Maps</td>
              <td className="p-3">De terceros (Google)</td>
              <td className="p-3">Solo si acepta el contenido de terceros: muestran los mapas de ubicación.</td>
              <td className="p-3">Según Google</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Actualmente este sitio <strong>no usa cookies de analítica ni de publicidad</strong>. Si en el futuro se incorporan, solo se activarán
        después de que usted las acepte.
      </p>
      <h2>Cómo gestionar sus preferencias</h2>
      <p>Puede aceptar, rechazar o configurar las cookies opcionales en cualquier momento:</p>
      <p>
        <CookieSettingsButton className="btn-secondary" />
      </p>
      <p>También puede borrar o bloquear las cookies desde la configuración de su navegador.</p>
    </LegalPage>
  );
}
