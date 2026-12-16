import type { APIRoute, GetStaticPaths } from 'astro';
import { apps } from '../apps';
import { legacyPages } from '../legacy';
import { categories, posts } from '../posts';

export const getStaticPaths = (() => [{ params: { format: 'xml' } }, { params: { format: 'txt' } }]) satisfies GetStaticPaths;

const pages: { path: string; updated?: string }[] = [
  ...['/', '/apps/', ...apps.map(({ url }) => url), '/about/', '/posts/', ...categories.map(({ id }) => `/category/${id}/`), ...legacyPages.map(({ url }) => url)].map((path) => ({ path })),
  ...posts.map(({ url, created }) => ({ path: url, updated: created })),
];

export const GET: APIRoute = ({ params, site }) => {
  const urls = pages.map(({ path, updated }) => ({ loc: new URL(path, site).href, updated }));
  if (params.format === 'txt') return new Response(urls.map(({ loc }) => `${loc}\n`).join(''));
  const entries = urls.map(({ loc, updated }) => `  <url><loc>${loc}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ''}</url>\n`).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}</urlset>\n`,
  );
};
