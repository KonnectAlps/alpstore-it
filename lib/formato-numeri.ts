const PAROLE = ['Zero', 'Un', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci'];
/** Numero in lettere per i testi che lo scrivono per esteso («Quattro esempi»); oltre dieci, in cifre. */
export const inLettere = (n: number) => PAROLE[n] ?? String(n);
