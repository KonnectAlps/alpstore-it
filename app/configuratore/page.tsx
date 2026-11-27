import type { Metadata } from 'next';
import { Configuratore } from '@/components/configuratore/Configuratore';
import { datiConfiguratore } from '@/lib/configuratore/dati';

export const metadata: Metadata = {
  title: 'Configuratore: progetta una soluzione 5G o IoT · AlpStore',
  description: "Parti da un caso d'uso o indica le famiglie di prodotti: il configuratore compone apparati e servizi da rivedere nella selezione e inviare come richiesta.",
};
export default function Pagina() {
  return <Configuratore dati={datiConfiguratore()} />;
}
