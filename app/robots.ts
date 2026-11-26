import type { MetadataRoute } from 'next';
export const dynamic = 'force-static';

// Versione di prova: i motori di ricerca restano fuori. Vedi il README per la produzione.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', disallow: '/' } };
}
