<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicLink, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import FeaturesGrid from './FeaturesGrid.svelte';
	import FeaturesGridRtl from './FeaturesGridRtl.svelte';

	type Props = SliceComponentProps<Content.ProductFeaturesSlice>;

	const { slice }: Props = $props();

</script>

{#snippet textContent()}
	{#if isFilled.richText(slice.primary.title)}
		<div class="h1 lg:h2"><PrismicRichText field={slice.primary.title} /></div>
	{/if}
	{#if isFilled.keyText(slice.primary.subtitle)}
		<div class="h4 my-4">{slice.primary.subtitle}</div>
	{/if}
	{#if isFilled.richText(slice.primary.description)}
	<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
		<PrismicRichText field={slice.primary.description} />
	</div>
	{/if}
{/snippet}

{#snippet btn()}
	<div class="btn btn-sm mt-6 py-2 md:px-4 font-medium text-surface-100 border-1 rounded-full hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
		Get Started
		<div class="icon ml-4 self-center">
			<ArrowRight size={18} />
		</div>
	</div>
{/snippet}

{#snippet bodyContent(field: any)}
	<div class="content mt-8 mb-4 text-black/85 text-pretty tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h2:text-balance prose-h3:text-xl prose-h3:text-balance prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:text-lg prose-p:text-balance prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

{#if slice.variation === 'gridLeft'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-4 lg:mx-8 my-12">
		<FeaturesGrid data={slice} />
	</div>
</section>
{:else if slice.variation === 'gridRight'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-4 lg:mx-8 my-12">
		<FeaturesGridRtl data={slice} />
	</div>
</section>
{:else if slice.variation === 'dark'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-fit py-4 bg-black/85">
		<div class="py-8 max-w-7xl mx-auto px-4 md:px-0 text-center text-balance">
			{#if isFilled.richText(slice.primary.title)}
				<div class="h1 text-surface-50"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 text-surface-300">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 max-w-[80ch] text-surface-500 text-balance mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}

			{#if isFilled.link(slice.primary.cta) }
                <PrismicLink field={slice.primary.cta} class="inline-flex px-6 py-1 mb-4 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200" />
				{#if isFilled.richText(slice.primary.cta_more_text)}
					<div class="font-display tracking-wide text-balance px-6 -mt-8">{@render bodyContent(slice.primary.cta_more_text)}</div>
				{/if}
            {/if}

			{#if isFilled.image(slice.primary.featured_image)}
			<div class="preview py-8 md:px-8 lg:px-0">
				<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
			</div>
			{/if}
		</div>
	</div>
</section>
{:else if slice.variation === 'header'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit mt-32">
		<div class="py-8 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.richText(slice.primary.title)}
			<div class="h1"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 px-4 text-balance">{slice.primary.subtitle}</div>
			{/if}

			
			{#if isFilled.image(slice.primary.featured_image)}
			<div class="relative preview py-8 md:px-8 lg:px-0">
				<!-- Centered text over image -->
				<div class="absolute inset-0 flex items-center justify-center">
					<p class="px-4 text-2xl lg:text-xl text-white tracking-wide font-medium">the ai built <em>by</em> brokers <em>for</em> brokers</p>
				</div>
				<PrismicImage field={slice.primary.featured_image} class="h-90 rounded-xl object-cover" />
			</div>
			{/if}

			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 text-balance mx-auto font-display">
				<!-- <PrismicRichText field={slice.primary.description} /> -->
				{@render bodyContent(slice.primary.description)}
			</div>
			{/if}

			{#if isFilled.link(slice.primary.cta) }
                <PrismicLink field={slice.primary.cta} class="inline-flex px-6 py-1 mb-4 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200" />
				{#if isFilled.richText(slice.primary.cta_more_text)}
					<div class="font-display tracking-wide text-balance px-6 -mt-8">{@render bodyContent(slice.primary.cta_more_text)}</div>
				{/if}
            {/if}
		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit">
		<div class="py-8 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.richText(slice.primary.title)}
			<div class="h1"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 px-4 text-balance">{slice.primary.subtitle}</div>
			{/if}
			

			{#if isFilled.image(slice.primary.featured_image)}
			<div class="preview py-8 md:px-8 lg:px-0 hidden lg:block">
				<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
			</div>

			<div class="w-full h-full lg:hidden p-4">
				<PrismicImage field={slice.primary.featured_image} class="rounded-lg object-cover aspect-square" />
			</div>
			{/if}

			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 text-balance mx-auto font-display">
				<!-- <PrismicRichText field={slice.primary.description} /> -->
				{@render bodyContent(slice.primary.description)}
			</div>
			{/if}

			{#if isFilled.link(slice.primary.cta) }
                <PrismicLink field={slice.primary.cta} class="inline-flex px-6 py-1 mb-4 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200" />
				{#if isFilled.richText(slice.primary.cta_more_text)}
					<div class="font-display tracking-wide text-balance px-6 -mt-8">{@render bodyContent(slice.primary.cta_more_text)}</div>
				{/if}
            {/if}
		</div>
	</div>
</section>
{/if}