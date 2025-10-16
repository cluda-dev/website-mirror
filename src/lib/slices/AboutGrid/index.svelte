<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.AboutGridSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit pt-6 pb-12">
		<div class="py-8 px-6 xl:px-0 text-black">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
				<div class="lg:col-span-8">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 text-balance">{slice.primary.title}</div>
					{/if}
					{#if isFilled.richText(slice.primary.subtitle)}
						<div class="h4 mt-4 text-primary-500 prose-em:font-medium-it"><PrismicRichText field={slice.primary.subtitle} /></div>
					{/if}
				</div>
				<div class="lg:col-span-4 lg:place-self-center">
					{#if isFilled.richText(slice.primary.description)}
						<div class="text-pretty font-display leading-6">
							<PrismicRichText field={slice.primary.description} />
						</div>
					{/if}
				</div>
			</div>
		</div>
	</div>
</section>
