<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.PostContentSlice>;

	const { slice }: Props = $props();
</script>

<svelte:head>
	<title>Cluda - {slice.primary.title}</title>
	{#if slice.primary.title}
		<meta name="og:title" content={slice.primary.title} />
	{/if}
</svelte:head>

{#snippet textContent(field: any)}
	<div class="content mt-8 mb-4 text-pretty tracking-wide prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

{#if slice.variation === 'specialPost'}
	<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
		<div class="w-full max-w-4xl mx-auto">
				<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
			
				<div class="px-8 py-2 bg-white/50 dark:bg-secondary-800/20">
					<h2 class="h1 lg:h2 pt-8 font-display font-semibold text-primary-900-100 text-balance">{slice.primary.title}</h2>
					{#each slice.primary.author as item }
						{#if isFilled.image(item.avatar)}
						<div class="author flex gap-3 w-32 content-center justify-start items-center pt-4">
							<PrismicImage field={item.avatar} class="w-8 h-8 object-cover p-1 rounded-full bg-primary-500" />
							<div class="flex-1 font-display">{item.name}</div>
						</div>
						{/if}
					{/each}

					{@render textContent(slice.primary.content)}
				</div>
			</div>
	</section>

{:else if slice.variation === 'successCase'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-4xl mx-auto">
			<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
		
			<div class="px-8 py-2 mb-12 bg-white/50 dark:bg-secondary-800/20">
				{#if isFilled.richText(slice.primary.quote)}					
					<!-- Render content as HTML -->
					<div class="content mt-8 mb-4 text-pretty tracking-wide prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
						<PrismicRichText field={slice.primary.quote}/>				
					</div>
				{/if}

				<h2 class="h1 lg:h2 pt-8 font-display font-semibold text-primary-900-100 text-balance">{slice.primary.title}</h2>
				{#each slice.primary.author as item }
					{#if isFilled.image(item.avatar)}
					<div class="author flex gap-3 w-32 content-center justify-start items-center pt-4">
						<PrismicImage field={item.avatar} class="w-8 h-8 object-cover p-1 rounded-full bg-primary-500" />
						<div class="flex-1 font-display">{item.name}</div>
					</div>
					{/if}
				{/each}

				{@render textContent(slice.primary.content)}
			</div>
		</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-4xl mx-auto">
			<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
		
			<div class="px-8 py-2 mb-12 bg-white/50 dark:bg-secondary-800/20">
				<h2 class="h1 lg:h2 pt-8 font-display font-semibold text-primary-900-100 text-balance">{slice.primary.title}</h2>
				{#each slice.primary.author as item }
					{#if isFilled.image(item.avatar)}
					<div class="author flex gap-3 w-32 content-center justify-start items-center pt-4">
						<PrismicImage field={item.avatar} class="w-8 h-8 object-cover p-1 rounded-full bg-primary-500" />
						<div class="flex-1 font-display">{item.name}</div>
					</div>
					{/if}
				{/each}

				{@render textContent(slice.primary.content)}

			</div>
		</div>
</section>
{/if}
