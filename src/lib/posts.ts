import { type CollectionEntry, getCollection } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/**
 * Every article, newest first. Drafts, and articles dated in the future, appear while writing
 * (`npm run dev`) but are left out of the built site. A future date schedules an article: the
 * site rebuilds every morning (.github/workflows/deploy.yml), and the first build on or after
 * that date publishes it.
 */
export async function allPosts(): Promise<Post[]> {
	const now = Date.now();
	const posts = await getCollection(
		'blog',
		(post) => import.meta.env.DEV || (!post.data.draft && post.data.pubDate.valueOf() <= now),
	);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Minutes to read, at about 230 words a minute; code and markup count too, which is close enough. */
export function readingMinutes(body: string | undefined): number {
	const words = (body ?? '').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 230));
}
