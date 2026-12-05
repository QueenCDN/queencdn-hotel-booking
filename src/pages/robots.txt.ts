import type { APIRoute } from 'astro';
import { site } from '../config/site';
import { absUrl, url } from '../lib/url';

/**
 * robots.txt is generated at build time so the sitemap URL always matches site.url.
 * Disallowed paths come from site.noindexPaths.
 */
export const GET: APIRoute = () => {
  const disallow = site.noindexPaths.map((path) => `Disallow: ${url(path)}`).join('\n');
  const body = `User-agent: *
Allow: ${url('/')}
${disallow}

Sitemap: ${absUrl('/sitemap-index.xml')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
