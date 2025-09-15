<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicImage, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.ImageBlockSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-4xl mx-auto">
		<div class="p-8 mb-12 bg-white/50 dark:bg-secondary-800/20">
			<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
		</div>
	</div>
</section>
