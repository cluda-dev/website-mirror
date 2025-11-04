import { redirectToPreviewURL } from '@prismicio/svelte/kit';
import { createClient } from '$lib/prismicio';

export const prerender = false;

export const GET = async (event) => {
	const client = createClient(event);
	return redirectToPreviewURL({ client, event });
};
