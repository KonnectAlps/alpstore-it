import type { Metadata, Viewport } from 'next';
import { roboto, bigShoulders } from './font';
import './globals.css';
import { FONDO } from '@/lib/aspetto';
import { contenuti } from '@/lib/contenuti';
import { catalogoPerIlBrowser } from '@/lib/contenuti/per-il-browser';
import { ContestoCatalogo } from '@/components/ContestoCatalogo';
import { Testata } from '@/components/Testata';
import { PiePagina } from '@/components/PiePagina';
import { Pillola } from '@/components/selezione/Pillola';
import { Documento } from '@/components/selezione/Documento';
import { ImportaLink } from '@/components/selezione/ImportaLink';

export const metadata: Metadata = {
  // Versione di prova: nessuna pagina va nei motori di ricerca.
  robots: { index: false, follow: false },
  title: 'AlpStore',
  // Il file ufficiale del logo non c'è: icona vuota, per non richiedere un favicon inesistente.
  icons: { icon: 'data:,' },
};

export const viewport: Viewport = { themeColor: FONDO === 'nero' ? '#111311' : '#ffffff' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { recapiti } = contenuti();
  return (
    <html lang="it" data-fondo={FONDO} className={`${roboto.variable} ${bigShoulders.variable}`}>
      <body>
        <a href="#contenuto" data-dietro-menu className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-field flottante focus:bg-paper focus:px-4 focus:py-3 focus:shadow-float">
          Vai al contenuto
        </a>
        <ContestoCatalogo dati={catalogoPerIlBrowser()}>
          <Testata accediUrl={recapiti.accediUrl} />
          <main id="contenuto" tabIndex={-1} data-dietro-menu className="outline-none">{children}</main>
          <PiePagina />
          <Pillola />
          <ImportaLink />
          <Documento />
        </ContestoCatalogo>
      </body>
    </html>
  );
}
