// Tipi minimi per la libreria QR (Kazuhiko Arase, licenza MIT), copiata dal vecchio sito; aggiunta solo la riga «export default».
declare const qrcode: (tipo: number, correzione: 'L' | 'M' | 'Q' | 'H') => {
  addData: (testo: string) => void;
  make: () => void;
  getModuleCount: () => number;
  isDark: (riga: number, colonna: number) => boolean;
};
export default qrcode;
