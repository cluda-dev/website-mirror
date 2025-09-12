<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import Testimonial from './Testimonial.svelte';

	type Props = SliceComponentProps<Content.TestimonialsSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto mb-10">
		<div class="pt-12 px-4 md:px-0 text-center text-balance">
			{#if isFilled.keyText(slice.primary.title)}
				<h2 class="h2">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<h4 class="h4 my-4">{slice.primary.subtitle}</h4>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div class="quotes grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 px-4">
			{#each slice.primary.quotes as item, i}
				<div id={'testimonials_'+ i.toString()} class="item">
					<Testimonial {item}/>
				</div>
			{/each}
		</div>

	</div>
</section>
