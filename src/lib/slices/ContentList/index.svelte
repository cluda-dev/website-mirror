<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { type SliceComponentProps } from '@prismicio/svelte';
	import ContentList from './ContentList.svelte';

	type Props = SliceComponentProps<Content.ContentListSlice>;

	const { slice, items: initialItems }: Props = $props();

	let items = $state(initialItems);

	// console.log(items);
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto">
		<div class="py-10 px-4 md:px-6 text-center">
			{#if isFilled.keyText(slice.primary.title) }
				<h2 class="h1 mt-30">{slice.primary.title}</h2>
			{/if}
			<div class="grid">
				<ContentList {items} />
			</div>
		</div>
	</div>
</section>
