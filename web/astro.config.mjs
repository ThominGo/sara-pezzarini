import { defineConfig, envField, sessionDrivers } from 'astro/config';
import { loadEnv } from 'vite';
import react from '@astrojs/react';
import sanity from '@sanity/astro';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

const env = loadEnv(process.env.NODE_ENV ?? 'development', process.cwd(), '');
const PROJECT_ID = env.PUBLIC_SANITY_PROJECT_ID || 'h4rgggeo';
const DATASET = env.PUBLIC_SANITY_DATASET || 'production';
// Version « aperçu » (Presentation dans le Studio) : rendu à la demande, brouillons lus en direct.
// Le site de production reste 100 % statique.
const PREVIEW = (process.env.PUBLIC_SANITY_PREVIEW ?? env.PUBLIC_SANITY_PREVIEW) === 'true';

// Adresse du site (PUBLIC_SITE_URL permet de la remplacer)
const SITE = process.env.PUBLIC_SITE_URL || env.PUBLIC_SITE_URL || 'https://sarapezzarini.fr';

// Safari sur iPad et iPhone n'applique pas `zoom` aux textes : les blocs rétrécissent, pas les lettres.
// Chaque taille de texte du CSS est multipliée par --fz : 1 partout, l'échelle de la page sur ces navigateurs
// (détecté dans Layout.astro).
const tailleTextes = {
  postcssPlugin: 'taille-textes',
  Declaration(decl) {
    if (decl.prop === 'font-size' && /^[\d.]+px$/.test(decl.value) && decl.value !== '0px') decl.value = `calc(${decl.value} * var(--fz, 1))`;
  },
};

export default defineConfig({
  site: SITE,
  output: PREVIEW ? 'server' : 'static',
  adapter: PREVIEW ? cloudflare({ imageService: 'passthrough', imagesBindingName: false, configPath: 'wrangler.preview.jsonc' }) : undefined,
  // Pas de sessions utilisées : stockage en mémoire, aucun KV à créer chez Cloudflare
  session: { driver: sessionDrivers.lruCache() },
  // CSS intégré au HTML : pas de requête bloquante avant l'affichage
  build: { inlineStylesheets: 'always' },
  integrations: [
    sanity({
      projectId: PROJECT_ID,
      dataset: DATASET,
      apiVersion: '2026-11-09',
      useCdn: false,
    }),
    react(),
    // pages en noindex : absentes du plan du site
    sitemap({ filter: (page) => !['/404', '/projets/exemple', '/mentions-legales', '/confidentialite'].some((p) => page.includes(p)) }),
  ],
  env: {
    schema: {
      SANITY_API_READ_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
    css: { postcss: { plugins: [tailleTextes] } },
    define: { 'import.meta.env.PUBLIC_SANITY_PREVIEW': JSON.stringify(PREVIEW ? 'true' : 'false') },
  },
});
