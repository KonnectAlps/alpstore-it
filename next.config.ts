import type { NextConfig } from "next";

const config: NextConfig = {
  // Sito statico: la build produce solo file in out/.
  // L'invio per posta, quando si farà, richiederà codice sul server: questa riga andrà rivista.
  output: "export",
  // Evita che «npm run dev» aggiunga da solo file (AGENTS.md) nella cartella del progetto.
  agentRules: false,
  trailingSlash: true,
  // Next non può ottimizzare le immagini in un sito statico: lo fa scripts/prepara.mjs.
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default config;
