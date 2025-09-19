<script lang="ts">
	import ImageAccordeon from '$lib/components/ImageAccordeon.svelte';
	import SpecialFeatures from '$lib/components/SpecialFeatures.svelte';
	import type { Content } from '@prismicio/client';
	import type { SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.SpecialFeaturesSlice>;

	const { slice }: Props = $props();
</script>
{#if slice.variation === 'withAccordion'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full md:h-full pt-12 pb-20 mt-20 bg-black/75">
		<div class="py-8 px-4 text-balance text-black">
			<ImageAccordeon data={slice} />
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
