import '@fontsource-variable/montserrat/wght.css';
import '@fontsource-variable/montserrat/wght-italic.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import LangProvider from '../components/Lang';
import Shell from '../components/Shell';

export const metadata = {
  title: 'NovaFit | Gimnasios en Santa Cruz de la Sierra',
  description: 'Siete sucursales NovaFit en Santa Cruz: musculación, CrossFit, boxeo, MMA y zumba. Horarios, precios y WhatsApp de cada sede.',
  openGraph: { title: 'NovaFit: aquí comienza el cambio', description: 'Gimnasios en Santa Cruz de la Sierra. Horarios, precios y sucursales.', locale: 'es_BO', type: 'website' },
};
export const viewport = { themeColor: '#08080a' };

export default function Layout({ children }) {
  return (
    <html lang="es-BO">
      <body><LangProvider><Shell>{children}</Shell></LangProvider></body>
    </html>
  );
}
