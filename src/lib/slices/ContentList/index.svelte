<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import ContentList from './ContentList.svelte';
	import { get } from 'svelte/store';

	type Props = SliceComponentProps<Content.ContentListSlice>;

	const { slice, items: initialItems }: Props = $props();

	let items = $state(initialItems);

	// console.log(items[0].first_publication_date);
	
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto">
		<div class="py-10 px-4 md:px-6 text-center text-black">
			{#if isFilled.keyText(slice.primary.title) }
				<h2 class="h1 mt-30">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.richText(slice.primary.subtitle) }
			<div class="h4 my-4 max-w-[44ch] text-balance mx-auto">
				<PrismicRichText field={slice.primary.subtitle}  />
			</div>
			{/if}
			{#if isFilled.richText(slice.primary.description) }
			<div class="my-4 lg:mb-8 max-w-[80ch] font-display text-balance mx-auto">
				<PrismicRichText field={slice.primary.description}  />
			</div>
			{/if}
			<div class="grid">
				<ContentList {items} />
			</div>
		</div>
	</div>
</section>
