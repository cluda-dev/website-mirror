<script lang="ts">
	import type { Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import Label from './Label.svelte';
	import ApiInput from '$lib/components/ApiInput.svelte';

	type Props = SliceComponentProps<Content.RichTextSlice>;

	const { slice }: Props = $props();
</script>

<section class="grid h-full">
	<div class="w-full max-w-7xl mx-auto bg-black/50 xl:rounded-b-xl">
		<div class="noisy relative overflow-hidden xl:rounded-b-xl py-12 px-4 md:px-0 text-center text-balance">
			
			<!-- svg noise filter -->
			<svg style="display: none;">
			<filter id="noise">
				<feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
				<feBlend mode="screen" in="SourceGraphic" />
			</filter>
			</svg>

			<div class="grid content-center justify-center place-self-center font-display my-12 py-8 px-4 sm:px-6 lg:px-8 text-pretty tracking-wide text-center prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:my-4 text-surface-600 prose-a:hover:underline prose-a:text-primary-300 hover:prose-a:text-primary-100 prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:font-semibold prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50">
				<PrismicRichText
					field={slice.primary.content}
					components={{
						label: Label
					}}
				/>
			</div>

		</div>

		<ApiInput />
	</div>
</section>

<style>
	.noisy {
        -webkit-touch-callout: none; /* iOS Safari */
        -webkit-user-select: none; /* Safari */
        -khtml-user-select: none; /* Konqueror HTML */
        -moz-user-select: none; /* Old versions of Firefox */
        -ms-user-select: none; /* Internet Explorer/Edge */
        user-select: none;
    }

    .noisy::before {
        content: '';
        opacity: 0.5;
        mix-blend-mode: multiply;
        filter: url(#noise);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -10;
    }
</style>
