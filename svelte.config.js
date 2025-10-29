import adapter from '@sveltejs/adapter-netlify';

const config = {
	kit: {
		prerender: {
			handleHttpError: ({ status, path, referrer }) => {
				if (status === 404) {
					console.warn(`Not found: ${path} (linked from ${referrer})`);
					return;
				}
				throw error(status, `Error prerendering ${path}`);
			}
		},
		adapter: adapter({
			edge: false,
			split: true
		})
	}
};

export default config;
