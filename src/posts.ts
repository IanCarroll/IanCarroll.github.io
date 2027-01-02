import { getCollection, type CollectionEntry } from 'astro:content';
import { otherLang, type Lang } from './i18n/helpers';

export interface Post {
  entry: CollectionEntry<'blog'>;
  lang: Lang;
  /** The filename, which is the same in both languages. */
  slug: string;
}

/** Every post, newest first. Drafts appear in the local preview only. */
const posts: Post[] = (await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft))
  .map((entry) => {
    const [lang, slug] = entry.id.split('/');
    return { entry, lang: lang as Lang, slug };
  })
  .sort((a, b) => b.entry.data.pubDate.valueOf() - a.entry.data.pubDate.valueOf() || a.slug.localeCompare(b.slug, 'en'));

const hasPost = (slug: string, lang: Lang) => posts.some((post) => post.slug === slug && post.lang === lang);

/** The posts for one language's list, with the other language's version where there is no translation. */
export const listPosts = (lang: Lang): Post[] =>
  posts.filter((post) => post.lang === lang || !hasPost(post.slug, lang));

/** Page addresses for getStaticPaths. */
export const postPaths = (lang: Lang) =>
  posts
    .filter((post) => post.lang === lang)
    .map((post) => ({
      params: { slug: post.slug },
      props: { post, translated: hasPost(post.slug, otherLang(lang)) },
    }));
