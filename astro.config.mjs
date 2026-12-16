import { readFile, rename, rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

const metadata = JSON.parse(await readFile('contents/metadata.json', 'utf8'));

export default defineConfig({
  site: 'https://amritghimire.com',
  trailingSlash: 'always',
  redirects: {
    '/home': '/',
    ...Object.fromEntries(
      Object.entries(metadata).map(([slug, { category }]) => [`/posts/${slug}`, `/${category.toLowerCase()}/${slug}/`]),
    ),
  },
  markdown: { syntaxHighlight: false },
  build: { inlineStylesheets: 'always' },
  integrations: [
    {
      name: 'flat-html-files',
      hooks: {
        // Astro writes finrup.html/index.html, and the App Store links need a plain finrup.html.
        'astro:build:done': async ({ dir, pages }) => {
          for (const { pathname } of pages) {
            if (!/\.html\/$/.test(pathname)) continue;
            const folder = new URL(pathname, dir);
            const file = new URL(pathname.slice(0, -1), dir);
            const temporary = new URL(`${pathname.slice(0, -1)}.tmp`, dir);
            await rename(new URL('index.html', folder), temporary);
            await rm(folder, { recursive: true });
            await rename(temporary, file);
          }
        },
      },
    },
  ],
});
