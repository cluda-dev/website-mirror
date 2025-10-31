import adapter from '@sveltejs/adapter-netlify';

const config = {
	kit: {
		adapter: adapter({
			edge: false,
			split: false
		}),
		prerender: {
			handleHttpError: ({ status, path, referrer }) => {
				if (status === 404) {
					console.warn(`Not found: ${path} (linked from ${referrer})`);
					return;
				}
				throw error(status, `Error prerendering ${path}`);
			}
		}
	}
};

export default config;
