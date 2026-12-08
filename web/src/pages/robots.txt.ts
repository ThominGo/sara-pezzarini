import type { APIRoute } from 'astro';

// robots.txt : tout reste ouvert, pour que les moteurs lisent la balise noindex tant que le site n'est pas live (PUBLIC_SITE_URL)
export const prerender = true;
export const GET: APIRoute = ({ site }) => {
  const live = !!import.meta.env.PUBLIC_SITE_URL;
  const body = live
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site).href}\n`
    : `User-agent: *\nAllow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
