<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.ProductFeaturesSlice>;

	const { slice }: Props = $props();
</script>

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
