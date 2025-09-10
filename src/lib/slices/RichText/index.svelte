<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import Label from './Label.svelte';

	type Props = SliceComponentProps<Content.RichTextSlice>;

	const { slice }: Props = $props();
</script>

<section class="h-[100dvh] grid content-center">
	<div class="w-full max-w-4xl min-h-[30em] mx-auto grid content-center font-display my-12 py-8 px-4 sm:px-6 lg:px-8 text-pretty bg-secondary-100/50 dark:bg-gray-800/50 rounded-sm hover:bg-secondary-50 dark:hover:bg-gray-950 hover:text-primary-600 transition-colors duration-500 cursor-pointer tracking-wide text-center prose-h1:text-3xl prose-h1:mb-4 prose-h1:text-primary-700-300 prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:my-4 prose-a:hover:underline prose-a:text-primary-600-400 hover:prose-a:text-primary-800-200">
		<PrismicRichText
			field={slice.primary.content}
			components={{
				label: Label
			}}
		/>
	</div>
</section>
