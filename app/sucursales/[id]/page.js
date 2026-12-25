import { Branch } from '../../../components/pages';
import { BRANCHES } from '../../../lib/data';
export const dynamicParams = false;
export const generateStaticParams = () => BRANCHES.map(({ id }) => ({ id }));
export async function generateMetadata({ params }) {
  const { id } = await params;
  const b = BRANCHES.find((x) => x.id === id);
  return { title: `${b.name} | NovaFit`, description: `${b.address}. Horarios, clases y WhatsApp.` };
}
export default async function Page({ params }) { return <Branch id={(await params).id} />; }
