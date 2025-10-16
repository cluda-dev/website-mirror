<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.AboutGridSlice>;

	const { slice }: Props = $props();
</script>

{#if slice.variation === 'bgImage' }
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full mx-auto h-fit pt-6 pb-12">
	{#if isFilled.image(slice.primary.bg_image)}
	<div class="relative w-full h-full py-28 overflow-hidden">
		<img src={slice.primary.bg_image.url} alt={slice.primary.bg_image.alt ?? ''} class="absolute top-0 left-0 w-fit h-full object-cover -z-10 hidden lg:block" />
		<div class="bg-surface-500 absolute top-0 left-0 w-full h-full -z-20"></div>

		<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center h-full px-6 lg:px-0">
				<div class="lg:col-span-7">
				</div>
				<div class="lg:col-span-5 lg:place-self-center text-black">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 text-balance">{slice.primary.title}</div>
					{/if}
					{#if isFilled.richText(slice.primary.subtitle)}
						<div class="h5 my-4 text-balance"><PrismicRichText field={slice.primary.subtitle} /></div>
					{/if}
					{#if isFilled.richText(slice.primary.description)}
						<div class="h6 text-pretty font-display leading-6 text-primary-500 prose-em:font-medium-it">
							<PrismicRichText field={slice.primary.description} />
						</div>
					{/if}
				</div>
			</div>
	</div>
	{/if}
	</div>
</section>

{:else}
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
{/if}

