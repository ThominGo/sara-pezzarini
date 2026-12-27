import type { APIRoute } from 'astro';
import { PREVIEW } from '../utils/preview';

// robots.txt : tout reste ouvert, aussi sur l'aperçu, pour que les moteurs y lisent la balise noindex. Le plan du site n'est annoncé qu'en production.
export const prerender = true;
export const GET: APIRoute = ({ site }) => {
  const body = !PREVIEW
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`
    : `User-agent: *\nAllow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
