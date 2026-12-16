import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';

const metadata = JSON.parse(readFileSync('contents/metadata.json', 'utf8'));
const read = (path) => readFileSync(`dist${path}index.html`, 'utf8');

test('every post keeps its URL, its legacy redirect and its place in the list', () => {
  const lists = globSync('dist/posts/{index.html,page/*/index.html}').map((file) => readFileSync(file, 'utf8')).join('');
  for (const [slug, { category }] of Object.entries(metadata)) {
    const url = `/${category.toLowerCase()}/${slug}/`;
    assert.match(read(url), /<article/);
    assert.ok(read(`/posts/${slug}/`).includes(`url=${url}`), `redirect for ${slug}`);
    assert.ok(lists.includes(`href="${url}"`), `${slug} is listed`);
  }
});

test('internal links resolve', () => {
  const broken = new Set();
  for (const file of globSync('dist/**/*.html')) {
    for (const [, url] of readFileSync(file, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      if (!existsSync(`dist${url}`)) broken.add(url);
    }
  }
  assert.deepEqual([...broken], []);
});

test('every app page lists its guides and links its support and policies', () => {
  const policies = { finrup: ['/support.html', '/finrup.html'], biznava: ['/tech/biznava-support/', '/biznava.html', '/terms.html'], biblioform: ['/tech/biblioform-support/', '/biblioform.html'] };
  for (const [app, urls] of Object.entries(policies)) {
    const guides = Object.entries(metadata).filter(([, post]) => post.tags?.split(',').includes(app)).map(([slug]) => `/tech/${slug}/`);
    const main = read(`/apps/${app}/`).match(/<main[\s\S]*<\/main>/)[0];
    for (const url of [...urls, ...guides]) assert.ok(main.includes(`href="${url}"`), `${app} links ${url}`);
  }
});

test('the sitemap lists every page that should be found, at an address that exists', () => {
  const urls = readFileSync('dist/sitemap.txt', 'utf8').trim().split('\n').map((url) => new URL(url).pathname);
  const xml = readFileSync('dist/sitemap.xml', 'utf8');
  for (const url of urls) {
    assert.equal(url, url.toLowerCase());
    assert.ok(existsSync(url.endsWith('.html') ? `dist${url}` : `dist${url}index.html`), url);
    assert.ok(xml.includes(`<loc>https://amritghimire.com${url}</loc>`), url);
  }
  for (const url of ['/apps/', '/apps/finrup/', '/about/', ...Object.entries(metadata).map(([slug, { category }]) => `/${category.toLowerCase()}/${slug}/`)]) {
    assert.ok(urls.includes(url), url);
  }
});

test('addresses that other services depend on are plain files', () => {
  const files = ['finrup', 'biznava', 'biblioform', 'privacy', 'terms', 'support', 'finrup-budgeting-tips', 'flowers', '404'].map((name) => `${name}.html`);
  for (const file of [...files, 'CNAME', 'robots.txt', 'favicon.ico', 'feed.xml', 'feed-tech.xml', 'feed-literature.xml', 'sitemap.xml', 'sitemap.txt']) {
    assert.ok(statSync(`dist/${file}`).isFile(), file);
  }
  assert.equal(globSync('dist/verification-follow_it-*.html').length, 3);
});

test('feeds carry every post in its category', () => {
  const all = Object.entries(metadata).map(([slug, { category }]) => `/${category.toLowerCase()}/${slug}/`);
  const feeds = { feed: all, 'feed-tech': all.filter((url) => url.startsWith('/tech/')), 'feed-literature': all.filter((url) => !url.startsWith('/tech/')) };
  for (const [feed, urls] of Object.entries(feeds)) {
    const guids = [...readFileSync(`dist/${feed}.xml`, 'utf8').matchAll(/<guid>https:\/\/amritghimire\.com([^<]*)/g)].map(([, url]) => url);
    assert.deepEqual(guids.toSorted(), urls.toSorted());
  }
});
