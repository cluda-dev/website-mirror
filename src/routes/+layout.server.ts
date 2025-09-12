import { createClient } from '$lib/prismicio';

export const prerender = 'auto';

export async function load({ url }) {
	const client = createClient();

	const navigation = await client.getSingle('main_nav');
	const footer = await client.getSingle('footer');

	return {
		navigation,
		footer,
		url: url.pathname
	};
}
