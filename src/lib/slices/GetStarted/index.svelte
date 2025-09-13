<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import EmailInput from './EmailInput.svelte';

	type Props = SliceComponentProps<Content.GetStartedSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto min-h-full h-[50dvh] lg:min-h-[20em] mt-40 lg:mt-20 grid content-center">
		{#if isFilled.keyText(slice.primary.cta_label)}

			<button class="flex justify-end gap-1 min-w-fit max-w-0.5 bg-black hover:bg-primary-600 text-surface-500 text-sm px-6 py-1 rounded-full mx-auto">
				<span class="text-left">
					{slice.primary.cta_label}
				</span>
				<div class="icon ml-4 self-center">
					<ArrowRight size={18} />
				</div>
			</button>

		{/if}
		<div class="pt-8 px-4 md:px-0 text-center">
			{#if isFilled.keyText(slice.primary.title)}
				<h2 class="h1 md:h2 text-balance">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<h4 class="h4 my-4">{slice.primary.subtitle}</h4>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 px-4 md:max-w-[32em] text-pretty mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>
		<div class="px-4 md:px-0 mx-auto">
			<EmailInput />
		</div>

	</div>
</section>
