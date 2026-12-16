import metadata from '../contents/metadata.json';

interface Metadata {
  title: string;
  category: string;
  excerpt: string;
  file: string;
  tags?: string | null;
  keywords?: string | null;
  image_url: string | null;
  created_at: string;
}

const sources = import.meta.glob<string>('../contents/**/*.md', { query: '?raw', import: 'default', eager: true });
const entries: Record<string, Metadata> = metadata;

export const categories = [
  { id: 'tech', name: 'Tech posts', tab: 'Tech', more: 'More posts', feed: '/feed-tech.xml' },
  { id: 'literature', name: 'Nepali poems', tab: 'Nepali poems', more: 'More Nepali poems', feed: '/feed-literature.xml' },
  { id: 'english_literature', name: 'English poems', tab: 'English poems', more: 'More English poems', feed: '/feed-literature.xml' },
];

export const posts = Object.entries(entries)
  .map(([slug, post]) => {
    const category = post.category.toLowerCase();
    return {
      slug,
      category,
      title: post.title,
      file: post.file,
      image: post.image_url,
      description: post.excerpt.replace(/\s+/g, ' ').trim(),
      tags: (post.tags ?? '').split(',').map((tag) => tag.trim().toLowerCase()).filter(Boolean),
      topics: [post.category, post.tags, post.keywords].flatMap((list) => (list ?? '').split(',').map((topic) => topic.trim()).filter(Boolean)),
      url: `/${category}/${slug}/`,
      isPoem: category !== 'tech',
      isVerse: category !== 'tech' && /<br|[^ \r\n] {2,}\r?\n\S/.test(sources[`../contents/${post.file}`]),
      lang: category === 'literature' || /[ऀ-ॿ]/.test(post.title) ? 'ne' : 'en',
      year: post.created_at.slice(0, 4),
      date: new Date(post.created_at.slice(0, 10)).toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' }),
      created: post.created_at,
    };
  })
  .sort((a, b) => Date.parse(b.created) - Date.parse(a.created));

export type Post = (typeof posts)[number];

export function toEntry({ title, url, lang, isVerse, date }: Post) {
  return { title, url, lang, note: isVerse ? `Poem, ${date}` : date };
}

const names: Record<string, string> = { finrup: 'Finrup', biznava: 'BizNava', biblioform: 'Biblioform', siri: 'Siri' };

export function tagName(tag: string) {
  return tag
    .split('-')
    .map((word) => names[word] ?? word)
    .join(' ');
}
