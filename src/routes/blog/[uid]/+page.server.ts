import { createClient } from '$lib/prismicio';
import { error } from '@sveltejs/kit';
import type { PageServerLoad, EntryGenerator } from './$types';

export const prerender = false;

export const load: PageServerLoad = async ({ params, fetch, cookies }) => {
	const client = createClient({ fetch, cookies });

	const page = await client.getByUID('blog_post', params.uid).catch(() => null);
	if (!page) {
		throw error(404, 'Blog post not found');
	}

	// Fetch all blog posts sorted by date (descending)
	// const allPages = await client.getAllByType('blog_post', {
	// 	orderings: [{ field: 'my.blog_post.date', direction: 'desc' }]
	// });

	// Fetch all blog posts sorted by first_publication_date (descending)
	// const allPages = await client.getAllByType('blog_post', {
	// 	orderings: [{ field: 'document.first_publication_date', direction: 'desc' }]
	// });

	// Fetch all blog posts sorted by last_publication_date (ascending)
	const allPages = await client.getAllByType('blog_post', {
		orderings: [{ field: 'document.last_publication_date', direction: 'asc' }]
	});

	const currentIndex = allPages.findIndex((p) => p.uid === params.uid);

	// const nextPage = currentIndex > 0 && currentIndex !== -1 ? allPages[currentIndex - 1] : null;
	// const previousPage =
	// 	currentIndex !== -1 && currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

	const previousPage =
		currentIndex !== -1 && currentIndex < allPages.length - 1 ? allPages[currentIndex + 1] : null;

	const nextPage = currentIndex > 0 && currentIndex !== -1 ? allPages[currentIndex - 1] : null;

	// Tags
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
		return { uid: page.uid };
	});
};
