// Font ospitati dal sito (next/font/local sui file di @fontsource): nessuna richiesta a server esterni,
// e la build funziona anche senza rete.
import localFont from 'next/font/local';

export const roboto = localFont({
  src: [
    { path: '../node_modules/@fontsource/roboto/files/roboto-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../node_modules/@fontsource/roboto/files/roboto-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../node_modules/@fontsource/roboto/files/roboto-latin-600-normal.woff2', weight: '600', style: 'normal' },
    // 700 serve solo ai pulsanti (vedi .btn in globals.css)
    { path: '../node_modules/@fontsource/roboto/files/roboto-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-roboto',
  display: 'swap',
});

export const bigShoulders = localFont({
  src: [{ path: '../node_modules/@fontsource/big-shoulders-display/files/big-shoulders-display-latin-700-normal.woff2', weight: '700', style: 'normal' }],
  variable: '--font-big-shoulders',
  display: 'swap',
});
