import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Every article, newest first. Drafts appear while writing (`npm run dev`) but are left out of the
 * built site, so they can't be read before they're published.
 */
export async function allPosts(): Promise<Post[]> {
	const posts = await getCollection('blog', (post) => import.meta.env.DEV || !post.data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Minutes to read, at about 230 words a minute; code and markup count too, which is close enough. */
export function readingMinutes(body: string | undefined): number {
	const words = (body ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}
