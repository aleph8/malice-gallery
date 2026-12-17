import type { APIRoute } from 'astro';
import { artworks, artworkHref, href } from '../lib/gallery';

export const GET: APIRoute = async ({ site, url }) => {
  const paths = [href(), href('proceso/'), href('obras/'), ...(await artworks()).map(({ id }) => artworkHref(id))];
  const entries = paths.map((path) => {
    const location = new URL(path, site ?? url).href.replaceAll('&', '&amp;');
    return `  <url><loc>${location}</loc></url>`;
  });

  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, '</urlset>'].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
