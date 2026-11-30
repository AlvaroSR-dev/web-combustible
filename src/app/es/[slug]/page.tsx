import { notFound } from 'next/navigation';
import { LocalityPage } from '@/layouts/LocalityPage';
import { getLocalityByPath, localities } from '@/data/localities';
import { buildMetadata } from '@/lib/seo';

// Páginas locales con las URLs originales de combustiblesfiel.es (/es/...).
type Props = { params: Promise<{ slug: string }> };

const esLocalities = localities.filter((l) => l.path.startsWith('/es/'));

export const dynamicParams = false;
export function generateStaticParams() {
  return esLocalities.map((l) => ({ slug: l.path.replace('/es/', '') }));
}

export async function generateMetadata({ params }: Props) {
  const l = getLocalityByPath(`/es/${(await params).slug}`);
  if (!l) return {};
  return buildMetadata({ title: l.metaTitle, description: l.metaDescription, path: l.path });
}

export default async function Page({ params }: Props) {
  const l = getLocalityByPath(`/es/${(await params).slug}`);
  if (!l) notFound();
  return <LocalityPage l={l} />;
}
