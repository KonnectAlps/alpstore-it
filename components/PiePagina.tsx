import Link from 'next/link';
import { contenuti } from '@/lib/contenuti';
import { LinkEsterno } from './ui/LinkEsterno';

const interazione = 'min-h-target min-w-11 items-center gap-2 hover:underline hover:underline-offset-4';
const stile = `inline-flex ${interazione}`;

function Colonna({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <div className="large:col-span-2">
      <h2 className="etichetta !font-sans !font-medium text-paper-warm">{titolo}</h2>
      <ul className="mt-1">{children}</ul>
    </div>
  );
}
const Voce = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <li><Link href={href} className={stile}>{children}</Link></li>
);

export function PiePagina() {
  const { recapiti: r, ambiti } = contenuti();
  const nomeAmbito = (id: string) => ambiti.find((a) => a.id === id)?.nome ?? id;
  return (
    <footer data-dietro-menu className="su-scuro bg-ink text-muted-dark">
      <div className="contenitore pb-24 pt-16 desktop:pt-32">
        <div className="grid gap-x-gutter gap-y-12 tablet:grid-cols-2 desktop:grid-cols-4 large:grid-cols-12">
          <div className="tablet:col-span-2 desktop:col-span-4 large:col-span-4">
            <p className="font-display text-[32px] text-paper-warm">AlpStore<span className="menta">.</span></p>
            <p className="mt-3 max-w-[40ch]">Configurato da noi. Controllato da te. AlpStore by KonnectΛlps, per aziende e pubblica amministrazione.</p>
          </div>
          <Colonna titolo="Catalogo">
            <Voce href="/prodotti/">Prodotti</Voce>
            {['iot', 'connettivita-rete', 'wireless', 'videosorveglianza-accessi'].map((id) => (
              <Voce key={id} href={`/prodotti/ambito/${id}/`}>{nomeAmbito(id)}</Voce>
            ))}
          </Colonna>
          <Colonna titolo="Soluzioni">
            <Voce href="/servizi/">Servizi</Voce>
            <Voce href="/configuratore/">Configuratore</Voce>
            <Voce href="/esempi/">Esempi di soluzione</Voce>
            <Voce href="/articoli/">Articoli</Voce>
          </Colonna>
          <Colonna titolo="Informazioni">
            <Voce href="/documenti/">Documenti e condizioni</Voce>
            <Voce href="/contatti/">Contatti</Voce>
            <li><LinkEsterno href={r.accediUrl} className={stile}>Accedi</LinkEsterno></li>
          </Colonna>
          <div className="large:col-span-2">
            <h2 className="etichetta !font-sans !font-medium text-paper-warm">{r.ragioneSociale}</h2>
            <address className="mt-1 not-italic">
              <span className="flex min-h-target items-center">{r.via}</span>
              <span className="flex min-h-target items-center">{r.citta}</span>
              <a href={`tel:+39${r.telefono.replace(/\s/g, '')}`} className={`flex ${interazione}`}>{r.telefono}</a>
              <a href={`mailto:${r.email}`} className={`flex ${interazione}`}>
                {/* se manca spazio va a capo solo dopo la chiocciola */}
                <span className="min-w-0 [overflow-wrap:anywhere]">{r.email.split('@')[0]}@<wbr />{r.email.split('@')[1]}</span>
              </a>
            </address>
          </div>
        </div>
        <div className="mt-16 grid gap-x-gutter gap-y-3 border-t border-[var(--hairline-dark)] pt-6 text-small large:grid-cols-12">
          <p className="flex min-h-target items-center large:col-span-4">{r.ragioneSociale} · {r.via}, {r.citta} · P. IVA {r.partitaIva}</p>
          <p className="large:col-span-8"><Link href="/documenti/#privacy" className={stile}>Privacy</Link></p>
        </div>
      </div>
    </footer>
  );
}
