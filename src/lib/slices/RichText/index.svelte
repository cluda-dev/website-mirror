<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import Label from './Label.svelte';

	type Props = SliceComponentProps<Content.RichTextSlice>;

	const { slice }: Props = $props();
</script>

{#if slice.primary.blog_post === true }
	<div class="w-full max-w-4xl mx-auto">		
			<div class="px-8 pt-2 pb-8 mb-12 bg-white/50 dark:bg-secondary-800/20">
				<div class="content my-4 text-pretty tracking-wide prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:text-lg prose-p:text-pretty prose-p:my-4 prose-a:hover:underline prose-a:text-primary-300 hover:prose-a:text-primary-100 prose-ul:text-left prose-ol:text-left prose-ol:text-lg prose-ul:text-lg prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:font-semibold prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50">
					 <PrismicRichText field={slice.primary.content}/>				
				 </div>
			</div>
	</div>

{:else}
<section class="grid h-full">
	<div class="w-full max-w-7xl mx-auto bg-black/50 xl:rounded-b-xl">
			<div class="grid content-center justify-center place-self-center font-display my-12 py-8 px-4 sm:px-6 lg:px-8 text-pretty tracking-wide text-center prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:text-lg prose-p:text-pretty prose-p:my-4 text-surface-600 prose-a:hover:underline prose-a:text-primary-300 hover:prose-a:text-primary-100 prose-ul:text-left prose-ol:text-left prose-ol:text-lg prose-ul:text-lg prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:font-semibold prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50">
				<PrismicRichText
					field={slice.primary.content}
					components={{
						label: Label
					}}
				/>
			</div>

	</div>
</section>
{/if}
