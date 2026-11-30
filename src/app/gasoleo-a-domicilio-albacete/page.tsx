import { LocalityPage } from '@/layouts/LocalityPage';
import { getLocality } from '@/data/localities';
import { buildMetadata } from '@/lib/seo';

const l = getLocality('albacete')!;
export const metadata = buildMetadata({ title: l.metaTitle, description: l.metaDescription, path: l.path });

export default function Page() {
  return <LocalityPage l={l} />;
}
