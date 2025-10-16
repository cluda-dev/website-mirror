<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.AboutGridSlice>;

	const { slice }: Props = $props();
</script>

{#snippet bodyContent(field: any)}
	<div class="content mt-8 mb-4 text-black/85 text-pretty tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h2:text-balance prose-h3:text-xl prose-h3:text-balance prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:text-lg prose-p:text-balance prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

{#if slice.variation === 'bgImage' }
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full mx-auto h-fit lg:pt-6 lg:pb-12">
	{#if isFilled.image(slice.primary.bg_image)}
	<div class="relative w-full h-full py-12 lg:py-28 overflow-hidden">
		<img src={slice.primary.bg_image.url} alt={slice.primary.bg_image.alt ?? ''} class="absolute top-0 left-0 w-fit h-full object-cover -z-10 hidden lg:block" />
		<div class="w-full h-full lg:hidden p-4">
			<PrismicImage field={slice.primary.bg_image} class="rounded-lg object-cover aspect-square" />
		</div>
		<div class="bg-surface-500 absolute top-0 left-0 w-full h-full -z-20"></div>

		<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center h-full px-6 lg:px-0 text-center lg:text-left">
				<div class="lg:col-span-7">
				</div>
				<div class="lg:col-span-5 lg:place-self-center text-black">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 text-balance">{slice.primary.title}</div>
					{/if}
					{#if isFilled.richText(slice.primary.subtitle)}
						<div class="h4 my-4 max-w-[28ch] mx-auto lg:mx-0"><PrismicRichText field={slice.primary.subtitle} /></div>
					{/if}
					{#if isFilled.richText(slice.primary.description)}
						<div class="h6 text-pretty font-display leading-6 text-primary-500 prose-em:font-medium-it">
							<PrismicRichText field={slice.primary.description} />
						</div>
					{/if}
				</div>
			</div>
	</div>
	{/if}
	</div>
</section>

{:else if slice.variation === 'centeredWgS' }
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit pb-6">
		<div class="py-8 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
			<div class="h1">{slice.primary.title}</div>
			{/if}
			{#if isFilled.richText(slice.primary.subtitle)}
				<div class="my-4 px-4 text-balance text-primary-500 text-xl tracking-wide uppercase font-medium"><PrismicRichText field={slice.primary.subtitle} /></div>
			{/if}
			

			{#if isFilled.image(slice.primary.bg_image)}
			<div class="preview py-8 md:px-8 lg:px-0">
				<PrismicImage field={slice.primary.bg_image} class="rounded-xl object-cover" />
			</div>
			{/if}

			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 text-balance mx-auto font-display">
				<!-- <PrismicRichText field={slice.primary.description} /> -->
				{@render bodyContent(slice.primary.description)}
			</div>
			{/if}

		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit pt-6 pb-16">
		<div class="py-8 px-6 xl:px-0 text-black">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 text-center lg:text-left">
				<div class="lg:col-span-7">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 text-balance">{slice.primary.title}</div>
					{/if}
					{#if isFilled.richText(slice.primary.subtitle)}
						<div class="h4 mt-4 text-primary-500 prose-em:font-medium-it"><PrismicRichText field={slice.primary.subtitle} /></div>
					{/if}
				</div>
				<div class="lg:col-span-5 lg:place-self-center">
					{#if isFilled.richText(slice.primary.description)}
						<div class="text-pretty text-lg font-display leading-7">
							<PrismicRichText field={slice.primary.description} />
						</div>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
{/if}

