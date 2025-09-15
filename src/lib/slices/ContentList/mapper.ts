import type { Client, Content, SliceMapper } from '@prismicio/client';

type Context = { client: Client<Content.AllDocumentTypes> };

type ContentListProps = {
	slice: Content.ContentListSlice;
	items: Content.BlogPostDocument<string>[] | Content.ProjectsDocument<string>[];
};

const mapper: SliceMapper<Content.ContentListSlice, ContentListProps, Context> = async ({
	slice,
	context
}) => {
	const { client } = context;
	const items =
		slice.primary.content_type === 'Blog Post'
			? await client.getAllByType('blog_post')
			: await client.getAllByType('projects');

	return { slice, items };
};

export default mapper;
