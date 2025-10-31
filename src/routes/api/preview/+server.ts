// export const prerender = false;

// import { redirectToPreviewURL } from '@prismicio/svelte/kit';
// import { createClient } from '$lib/prismicio.js';

// export async function GET({ fetch, request, cookies }) {
// 	const client = createClient({ fetch });
// 	return await redirectToPreviewURL({ client, request, cookies });
// }

import { redirect } from '@sveltejs/kit';
import { createClient } from '$lib/prismicio';

export const prerender = false;

export async function GET({ url, cookies }) {
	const token = url.searchParams.get('token');
	const client = createClient();

	const redirectUrl = await client.resolvePreviewURL({
		linkResolver: (doc) => {
			if (doc.type === 'page') return `/${doc.uid}`;
			if (doc.type === 'blog_post') return `/blog/${doc.uid}`;
			return '/';
		},
		defaultURL: '/',
		previewToken: token ?? undefined
	});

	if (token !== null) cookies.set('io.prismic.preview', token, { path: '/' });

	throw redirect(302, redirectUrl);
}
