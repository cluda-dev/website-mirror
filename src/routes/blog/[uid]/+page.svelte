<script lang="ts">
	import { SliceZone } from '@prismicio/svelte';

	import { components } from '$lib/slices';
	import type { PageProps } from './$types';

	const { data }: PageProps = $props();
	
</script>

<svelte:head>
	<title>{data.page.data.meta_title}</title>
	{#if data.page.data.meta_description}
		<meta name="description" content={data.page.data.meta_description} />
	{/if}
	{#if data.page.data.meta_title}
		<meta name="og:title" content={data.page.data.meta_title} />
	{/if}
	{#if data.page.data.meta_image}
		<meta name="og:image" content={data.page.data.meta_image.url} />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

<SliceZone slices={data.page.data.slices} {components} />

<!-- Pagination -->
{#if data.nextPage || data.previousPage}
	<section class="w-full max-w-4xl mx-auto my-12 px-4 lg:px-0">
		{#if !data.previousPage}
		<div class="flex justify-end">
			{#if data.nextPage}
				<a href={`/blog/${data.nextPage.uid}`} class="px-4 py-2 bg-surface-50/50 text-black/50 rounded-lg hover:bg-primary-200 hover:text-black">
					Previous &rarr;
				</a>
			{/if}
		</div>
		{:else}
		<div class="flex justify-between">
			{#if data.previousPage}
				<a href={`/blog/${data.previousPage.uid}`} class="px-4 py-2 bg-surface-50/50 text-black/50 rounded-lg hover:bg-primary-200 hover:text-black">
					&larr; Next
				</a>
			{/if}
			{#if data.nextPage}
				<a href={`/blog/${data.nextPage.uid}`} class="px-4 py-2 bg-surface-50/50 text-black/50 rounded-lg hover:bg-primary-200 hover:text-black">
					Previous &rarr;
				</a>
			{/if}
		</div>
		{/if}
	</section>
{/if}

<!-- Related Posts -->
{#if data.relatedPosts && data.relatedPosts.length > 0}
	<section class="w-full max-w-4xl mx-auto my-12 px-4 lg:px-0">
		<h2 class="h2 my-12 font-display font-semibold text-primary-900-100 text-balance text-center">Related Posts</h2>
		<div class="grid md:grid-cols-2 gap-4 lg:gap-6 lg:grid-cols-3">
			{#each data.relatedPosts as post, index (post.id + index)}
				<div class="py-1">
					<a href={`/blog/${post.uid}`} class="group bg-white rounded-xl">
						<header class="w-fit col-span-1">
						{#if 'thumbnail' in post.data && post.data.thumbnail}
							<img src={post.data.thumbnail.url} alt={post.data.thumbnail.alt} class="w-full h-full object-cover aspect-video grayscale-50 md:grayscale group-hover:grayscale-0 rounded-t-xl transition-all duration-500" />
						{/if}
						</header>
			
						<article class="col-span-2 space-y-4 p-4 text-left bg-white">

							<div class="h3 md:h4 leading-6 md:leading-7 line-clamp-4 pb-1 font-display font-normal dark:text-primary-100 text-balance group-hover:text-primary-900-100">
								{('title' in post.data && post.data.title)
									|| ('name' in post.data && post.data.name)
									|| ''}
							</div>

						</article>
			
						<footer class="flex items-center justify-between gap-4 px-4 py-2 md:p-4 text-surface-600 dark:text-secondary-400 group-hover:text-secondary-600 group-hover:dark:text-secondary-200 bg-white rounded-b-xl">
							{#if 'view_more_text' in post.data}
                                <small class="text-primary-500">{post.data.view_more_text}</small>
                            {/if}
							
						</footer>
					</a>
				</div>
			{/each}
		</div>
	</section>
{/if}
