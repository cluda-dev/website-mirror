<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.ProductFeaturesSlice>;

	const { slice }: Props = $props();
</script>

{#if slice.variation === 'gridLeft'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-8 my-12">
		<div class="w-full max-w-7xl mx-auto min-h-fit overflow-clip bg-black rounded-xl">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em] ">
				<div class="text-left text-balance content-center justify-center p-10">
					<div class="text-surface-500">
						{#if isFilled.keyText(slice.primary.title)}
							<h2 class="h2">{slice.primary.title}</h2>
						{/if}
						{#if isFilled.keyText(slice.primary.subtitle)}
							<h4 class="h4 my-4">{slice.primary.subtitle}</h4>
						{/if}
						{#if isFilled.richText(slice.primary.description)}
						<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
							<PrismicRichText field={slice.primary.description} />
						</div>
						{/if}
						
						<button class="btn-sm md:mx-4 my-4 md:m-0 py-2 px-4 font-medium text-surface-100 border-1 rounded-lg uppercase hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
							See Feature
						</button>
					</div>
				</div>
				{#if isFilled.image(slice.primary.featured_image)}
				<div class="preview content-center justify-center">
					<PrismicImage field={slice.primary.featured_image} class="h-full object-cover md:rounded-r-xl" />
				</div>
				{/if}
			</div>
		</div>
	</div>
</section>
{:else if slice.variation === 'gridRight'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-8 my-12">
		<div class="w-full max-w-7xl mx-auto min-h-fit overflow-clip bg-black rounded-xl">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em]">
				{#if isFilled.image(slice.primary.featured_image)}
				<div class="preview content-center justify-center">
					<PrismicImage field={slice.primary.featured_image} class="h-full object-cover md:rounded-l-xl" />
				</div>
				{/if}
				<div class="text-right text-balance content-center justify-center p-10">
					<div class="text-surface-500">
						{#if isFilled.keyText(slice.primary.title)}
							<h2 class="h2">{slice.primary.title}</h2>
						{/if}
						{#if isFilled.keyText(slice.primary.subtitle)}
							<h4 class="h4 my-4">{slice.primary.subtitle}</h4>
						{/if}
						{#if isFilled.richText(slice.primary.description)}
						<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
							<PrismicRichText field={slice.primary.description} />
						</div>
						{/if}
						
						<button class="btn-sm mx-4 my-4 md:m-0 py-2 px-4 font-medium text-surface-100 border-1 rounded-lg uppercase hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
							See Feature
						</button>
					</div>
				</div>
				
			</div>
		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto min-h-[25dvh] lg:min-h-fit">
		<div class="py-12 px-4 md:px-0 text-center text-balance">
			{#if isFilled.keyText(slice.primary.title)}
				<h2 class="h2">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<h4 class="h4 my-4">{slice.primary.subtitle}</h4>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}

			{#if isFilled.image(slice.primary.featured_image)}
			<div class="preview mt-4 md:px-8">
				<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
			</div>
			{/if}
		</div>
	</div>
</section>
{/if}