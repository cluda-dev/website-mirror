<script lang="ts">
    import { type Content } from '@prismicio/client';
	import { PrismicImage, PrismicLink } from '@prismicio/svelte';

    type PageProps = { items: Content.BlogPostDocument[] | Content.ProjectsDocument[] };
    let { items } = $props();
    let originalItems = [...items]; // Keep a copy of the original items

    // Get the publication date of a document
    function getPublishDate(doc: Content.BlogPostDocument | Content.ProjectsDocument) {
        if (doc.first_publication_date) {
            return new Date(doc.first_publication_date).toLocaleDateString('en-gb', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
            });
        } else {
            return null;
        }
    }

    // Sort items by publication date (newest first)
    function sortByDate(a: Content.BlogPostDocument | Content.ProjectsDocument, b: Content.BlogPostDocument | Content.ProjectsDocument) {
        const dateA = a.last_publication_date ? new Date(a.last_publication_date) : new Date(a.first_publication_date || 0);
        const dateB = b.last_publication_date ? new Date(b.last_publication_date) : new Date(b.first_publication_date || 0);
        return dateB.getTime() - dateA.getTime();
    }

    // Sort items by title alphabetically
    function sortByTitle(a: Content.BlogPostDocument | Content.ProjectsDocument, b: Content.BlogPostDocument | Content.ProjectsDocument) {
        const titleA = String(('title' in a.data && a.data.title) || ('name' in a.data && a.data.name) || '');
        const titleB = String(('title' in b.data && b.data.title) || ('name' in b.data && b.data.name) || '');
        return titleA.localeCompare(titleB);
    }

    // Extract unique tags from items
    function getTags(items: Array<Content.BlogPostDocument | Content.ProjectsDocument>): string[] {
        const tagsSet = new Set<string>();
        items.forEach(item => {
            if ('tags' in item && item.tags) {
                item.tags.forEach(tag => tagsSet.add(tag));
            }
        });
        return Array.from(tagsSet);
    }

    // Filter items by tag
    function filterByTag(items: Array<Content.BlogPostDocument | Content.ProjectsDocument>, tag: string): (Content.BlogPostDocument | Content.ProjectsDocument)[] {
        if (!tag) return originalItems; // Return unfiltered items when no tag is selected
        return items.filter(item => {
            if ('tags' in item && item.tags) {
                items.sort(sortByDate);
                return item.tags.includes(tag);
            }
            return false;
        });
    }

    // Initial sort by date
    items.sort(sortByDate);
    let selectedTag = $state<string>(''); // default to "All"

</script>

<!-- Sort by tag -->
 <div class="w-full lg:max-w-4xl grid auto-cols-max grid-flow-col gap-2 lg:gap-4 py-6">
   <button
	onclick={() => {
		selectedTag = '';
		items = filterByTag(originalItems, selectedTag);
	}}
	class="px-4 py-1 rounded-full font-medium capitalize
		{selectedTag === '' ? 'bg-primary-800 text-white' : 'bg-primary-100 text-primary-800 hover:bg-primary-200'}"
>
	All
</button>

{#each getTags(originalItems) as tag}
	<button
		onclick={() => {
			selectedTag = tag;
			items = filterByTag(originalItems, tag);
		}}
		class="px-4 py-1 rounded-full font-medium capitalize
			{selectedTag === tag ? 'bg-primary-800 text-white' : 'bg-primary-100 text-primary-800 hover:bg-primary-200'}"
	>
		{tag}
	</button>
{/each}


    <!-- <button onclick={() => items = filterByTag(items, 'featured')} class="px-4 py-2 bg-primary-100 text-primary-800 rounded-full font-medium">Featured</button> -->
 </div>

<div class="grid md:grid-cols-2 gap-4 lg:gap-6 lg:grid-cols-3 py-6">
    {#each items as post, index (post.id + index)}
       
            <div class="py-1">
                <PrismicLink document={post}>
                    <div class="group bg-surface-50 rounded-xl">
                        <header class="w-fit col-span-1">
                        {#if 'thumbnail' in post.data && post.data.thumbnail}
                            <PrismicImage field={post.data.thumbnail} class="w-full h-full object-cover aspect-video grayscale-50 md:grayscale group-hover:grayscale-0 rounded-t-xl transition-all duration-500" />
                        {/if}
                        </header>
            
                        <article class="col-span-2 space-y-4 p-4 text-left">

                            <div class="h3 md:h4 leading-6 md:leading-7 line-clamp-4 pb-1 font-display font-normal dark:text-primary-100 text-balance group-hover:text-primary-900-100">
                                {('title' in post.data && post.data.title)
                                    || ('name' in post.data && post.data.name)
                                    || ''}
                            </div>

                        </article>
            
                        <footer class="flex items-center justify-between gap-4 px-4 py-2 md:p-4 text-surface-600 dark:text-secondary-400 group-hover:text-secondary-600 group-hover:dark:text-secondary-200">
                            {#if 'tags' in post && post.tags.length > 0}
                                <div class="flex flex-wrap gap-2">
                                    {#each post.tags as tag}
                                        <span class="text-xs bg-primary-50 text-primary-800 px-3 py-1 rounded-full font-medium capitalize">{tag}</span>
                                    {/each}
                                </div>
                            {/if}
                            
                            {#if 'view_more_text' in post.data}
                                <small class="text-primary-500">{post.data.view_more_text}</small>
                            {/if}
                            <!-- {#if getPublishDate(post)}
                                <small class="whitespace-nowrap text-surface-700">{getPublishDate(post)}</small>
                            {/if} -->
                        </footer>
                    </div>
                </PrismicLink>
            </div>       

    {/each}
</div>