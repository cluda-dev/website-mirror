<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import Label from './Label.svelte';

	type Props = SliceComponentProps<Content.RichTextSlice>;

	const { slice }: Props = $props();
</script>

<section class="h-[100dvh] grid content-center">
	<div class="w-full max-w-4xl min-h-[30em] mx-auto grid content-center justify-start font-display my-12 py-8 px-4 sm:px-6 lg:px-8 text-pretty bg-secondary-100/50 dark:bg-gray-800/50 rounded-sm hover:bg-secondary-50 dark:hover:bg-gray-950 hover:text-primary-600 transition-colors duration-500 cursor-pointer tracking-wide text-left prose-h1:text-3xl prose-h1:mb-4 prose-h1:text-primary-700-300 prose-h1:font-medium prose-h1:tracking-wider prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:my-4 prose-a:hover:underline prose-a:text-primary-600-400 hover:prose-a:text-primary-800-200 prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:text-primary-700-300 prose-strong:font-semibold prose-em:text-primary-600-400 prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50">
		<PrismicRichText
			field={slice.primary.content}
			components={{
				label: Label
			}}
		/>
	</div>
</section>
