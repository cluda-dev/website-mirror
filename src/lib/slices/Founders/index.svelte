<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.FoundersSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit pb-12">
		<div class="pt-12 pb-4 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
				<h2 class="h1 lg:h2">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 tracking-wider">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 max-w-[80ch] text-balance mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div class="w-full max-w-lg lg:max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 p-6 md:py-4">
			{#each slice.primary.founders as founder }
			<div class="founder card group p-4 bg-black text-surface-600">
				{#if isFilled.image(founder.avatar) }
					<PrismicImage field={founder.avatar} class="mx-auto mb-4 w-full h-fit rounded-md" />
				{/if}
				{#if isFilled.keyText(founder.name) }
					<div class="h3 lg:h4 text-surface-50">{founder.name}</div>
				{/if}
				{#if isFilled.keyText(founder.position) }
					<div class="h6 text-sm text-primary-300">{founder.position}</div>
				{/if}
				{#if isFilled.richText(founder.quote) }
				<div class="text-sm pt-4 pb-2 text-pretty">
					<PrismicRichText field={founder.quote} />
				</div>
				{/if}
			</div>
			{/each}
		</div>
	</div>
</section>
