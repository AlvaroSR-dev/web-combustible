import type { ReactNode } from 'react';
import { PageHero } from './PageHero';

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero title={title} crumbs={[{ label: title, href: path }]} />
      <div className="container max-w-3xl py-14 md:py-20">
        <div className="prose-fiel">{children}</div>
        <p className="mt-10 text-sm text-ink-mute">Última actualización: noviembre de 2026.</p>
      </div>
    </>
  );
}
