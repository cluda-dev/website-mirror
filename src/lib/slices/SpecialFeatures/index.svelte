<script lang="ts">
	import ImageAccordeon from '$lib/components/ImageAccordeon.svelte';
	import SpecialFeatures from '$lib/components/SpecialFeatures.svelte';
	import VideoAccordion from '$lib/components/VideoAccordion.svelte';
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.SpecialFeaturesSlice>;

	const { slice }: Props = $props();
</script>
{#if slice.variation === 'withAccordion'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full min-h-[50dvh] h-fit py-6 bg-black/85">
		<div class="pt-10 max-w-7xl mx-auto px-4 md:px-0 text-center text-balance">
			{#if isFilled.keyText(slice.primary.title)}
				<div class="h1 text-surface-50">{slice.primary.title}</div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 text-surface-300">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-6 max-w-[75ch] h5 text-surface-500 text-balance mx-auto font-display tracking-wide prose-strong:font-medium">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div class="py-8 px-0 md:px-4 text-balance text-black">
			<ImageAccordeon data={slice} />
		</div>
	</div>
</section>
{:else if slice.variation === 'videoAccordion'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full min-h-[50dvh] h-fit py-6 bg-black/85">
		<div class="pt-10 max-w-7xl mx-auto px-4 md:px-0 text-center text-balance">
			{#if isFilled.keyText(slice.primary.title)}
				<div class="h1 text-surface-50">{slice.primary.title}</div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 text-surface-300">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-6 max-w-[75ch] h5 text-surface-500 text-balance mx-auto font-display tracking-wide prose-strong:font-medium">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div class="py-8 px-0 md:px-4 text-balance text-black">
			<VideoAccordion data={slice} />
		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit">
		<div class="py-8 px-4 md:px-0 text-center text-balance text-black">
			<SpecialFeatures data={slice} />
		</div>
	</div>
</section>
{/if}
