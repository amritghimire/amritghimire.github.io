import type { APIRoute, GetStaticPaths } from 'astro';
import { posts, type Post } from '../posts';

const feeds: { feed: string; title: string; includes: (post: Post) => boolean }[] = [
  { feed: 'feed', title: 'Amrit Ghimire', includes: () => true },
  { feed: 'feed-tech', title: 'Amrit Ghimire - Tech', includes: (post) => !post.isPoem },
  { feed: 'feed-literature', title: 'Amrit Ghimire - Literature', includes: (post) => post.isPoem },
];

export const getStaticPaths = (() => feeds.map((props) => ({ params: { feed: props.feed }, props }))) satisfies GetStaticPaths;

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;' };
const element = (name: string, text: string) => `<${name}>${text.replace(/[&<>]/g, (character) => escapes[character])}</${name}>`;

export const GET: APIRoute<(typeof feeds)[number]> = ({ props, site }) => {
  const items = posts.filter(props.includes).map((post) => {
    const url = new URL(post.url, site).href;
    return [
      '<item>',
      element('title', post.title),
      element('link', url),
      element('guid', url),
      element('description', post.description),
      ...post.topics.map((topic) => element('category', topic)),
      element('pubDate', new Date(post.created).toUTCString()),
      '</item>',
    ].join('');
  });
  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>\n<rss version="2.0"><channel>${element('title', props.title)}${element('link', `${site}`)}${element('description', `Blog posts by ${props.title}`)}\n${items.join('\n')}\n</channel></rss>\n`,
  );
};
