import { createClient } from '$lib/prismicio';
import { enableAutoPreviews } from '@prismicio/svelte/kit';

export const prerender = 'auto';

export async function load(event) {
	const client = createClient(event);
	enableAutoPreviews({ client, event });

	const navigation = await client.getSingle('main_nav');
	const footer = await client.getSingle('footer');

	return {
		navigation,
		footer,
		url: event.url.pathname
	};
}
