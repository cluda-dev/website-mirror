<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import { Splide, SplideSlide, type Options } from '@splidejs/svelte-splide';
	import '@splidejs/svelte-splide/css';
	import Testimonial from './Testimonial.svelte';

	type Props = SliceComponentProps<Content.TestimonialsSlice>;

	const { slice }: Props = $props();

	// Slider Props
	let dNum = 3;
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
		gap: '0.125rem',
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

{#if slice.variation === 'single'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-full mx-auto pb-12 bg-surface-100">
		<div class="pt-12 pb-6 px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
				<div class="h1">{slice.primary.title}</div>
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

		<div class="quote max-w-7xl mx-auto px-4 lg:px-0">
			{#each slice.primary.quotes as item}
				<div class="block">
					<div class="font-display text-surface-50 h-full mb-12 lg:mb-0">
						<div class="grid max-w-screen-xl h-full px-4 py-6 mx-auto text-left lg:pb-16 lg:px-6">
							<figure class="grid grid-rows-2 max-w-lg min-h-[16em] mx-auto items-center justify-center self-center content-start bg-black/85 pt-6 px-4 rounded-sm">
								<div class="self-start italic font-medium-it prose-em:font-medium-it prose-p:font-medium-it text-lg/snug lg:text-md text-pretty leading-6 line-clamp-8 px-4 text-surface-300">
									<PrismicRichText field={item.quote} />
								</div>
								<figcaption class="flex items-center justify-start place-content-end mt-6 space-x-3 scale-85">
									<PrismicImage field={item.avatar} class="w-8 h-8 -ml-2 rounded-full dark:border" />
									<div class="flex items-center divide-x-1 divide-gray-500 dark:divide-gray-200">
										<div class="pr-4 text-sm font-medium text-gray-900-100">{item.name}</div>
										<div class="pl-6 md:pl-4 text-xs font-light text-gray-200">{item.position} at {item.company}</div>
									</div>
								</figcaption>
							</figure>
						</div>
					</div>
				</div>
			{/each}
		</div>

	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-full mx-auto pb-12 bg-white">
		<div class="pt-12 pb-6 px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
				<div class="h1">{slice.primary.title}</div>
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

		<div class="quote max-w-7xl mx-auto px-4 lg:px-0">

			<div class="hidden lg:block">
				{@render slider(mainOptions)}
			</div>
			<div class="block lg:hidden">
				{@render slider(mobileOptions)}
			</div>
		</div>

	</div>
</section>
{/if}
<style>
    :global(.splide__pagination__page.is-active) {
        background-color: var(--color-primary-500)
    }
   :global(.splide__pagination__page) {
        background-color: var(--color-surface-950);
    }
</style>
