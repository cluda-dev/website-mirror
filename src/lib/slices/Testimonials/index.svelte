<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import { Splide, SplideSlide, type Options } from '@splidejs/svelte-splide';
	import '@splidejs/svelte-splide/css';
	import Testimonial from './Testimonial.svelte';

	type Props = SliceComponentProps<Content.TestimonialsSlice>;

	const { slice }: Props = $props();

	// Slider Props
	let dNum = 2;
	let mNum = 1;
	let duration = 6000;
	let move = 1;

	const mainOptions : Options = {
		autoplay: true,
		lazyLoad: 'nearby',
		interval: duration,
		type: 'loop',
		perPage: dNum,
		perMove: move,
		gap: '0.25rem',
		arrows: false,
		pagination: true,
		autoHeight: true
	};

	const mobileOptions : Options = {
		autoplay: true,
		lazyLoad: 'nearby',
		interval: duration,
		type: 'loop',
		perPage: mNum,
		perMove: move,
		gap: '0.5rem',
		arrows: false,
		pagination: true,
		autoHeight: true
	};
</script>

<!-- Slider -->
{#snippet slider(options : Options)}
	<Splide {options} aria-label="Testimonials">
		{#each slice.primary.quotes as item, i}

			<SplideSlide>
				<div id={'testimonials_'+ i.toString()} class="item">
					<Testimonial {item}/>
				</div>
			</SplideSlide>

		{/each}
	</Splide>
{/snippet}

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto mb-10">
		<div class="py-12 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
				<h2 class="h1 lg:h2">{slice.primary.title}</h2>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div class="quotes px-4">

			<div class="hidden lg:block">
				{@render slider(mainOptions)}
			</div>
			<div class="block lg:hidden">
				{@render slider(mobileOptions)}
			</div>
		</div>

	</div>
</section>

<style>
    :global(.splide__pagination__page.is-active) {
        background-color: var(--color-primary-500)
    }
   :global(.splide__pagination__page) {
        background-color: var(--color-surface-950);
    }
</style>
