import { Discipline } from '../../../components/pages';
import { ALL, bySlug } from '../../../lib/disciplines';
export const dynamicParams = false;
export const generateStaticParams = () => ALL.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const d = bySlug((await params).slug);
  return { title: `${d.name} en Santa Cruz | NovaFit`, description: `${d.lead[0]} Horarios y sucursales NovaFit.` };
}
export default async function Page({ params }) { return <Discipline slug={(await params).slug} />; }
