import { createClient } from '$lib/prismicio';
import type { PageServerLoad, EntryGenerator } from './$types';

export const load: PageServerLoad = async ({ params, fetch, cookies }) => {
	const client = createClient({ fetch, cookies });

	const page = await client.getByUID('blog_post', params.uid);

	// Fetch all blog posts sorted by date (descending)
	const allPages = await client.getAllByType('blog_post', {
		orderings: [{ field: 'my.blog_post.date', direction: 'desc' }]
	});

	const currentIndex = allPages.findIndex((p) => p.uid === params.uid);
	const nextPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
	const previousPage = currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;
	const tags = page.tags || [];

	return {
		page,
		title: page.data.title || page.data.meta_title,
		meta_title: page.data.meta_title || page.data.title,
		meta_description: page.data.meta_description,
		meta_image: page.data.meta_image,
		tags,
		nextPage,
		previousPage,
		relatedPosts: allPages
			.filter((p) => p.uid !== params.uid && p.tags.some((tag) => tags.includes(tag)))
			.slice(0, 3)
	};
};

export const entries: EntryGenerator = async () => {
	const client = createClient();

	const pages = await client.getAllByType('blog_post');

	return pages.map((page) => {
		return {
			uid: page.uid,
			title: page.data.title || page.data.meta_title,
			meta_title: page.data.meta_title || page.data.title,
			meta_description: page.data.meta_description,
			meta_image: page.data.meta_image,
			tags: page.tags || []
		};
	});
};
