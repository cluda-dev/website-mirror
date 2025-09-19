<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicLink, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import { Splide, SplideSlide, type Options } from '@splidejs/svelte-splide';
	import '@splidejs/svelte-splide/css';

	type Props = SliceComponentProps<Content.LogosGridSlice>;

	const { slice }: Props = $props();

	// Slider Props
	let dNum = 6;
	let mNum = 3;
	let duration = 5000;
	let move = 2;

	const mainOptions : Options = {
		autoplay: true,
		lazyLoad: 'nearby',
		interval: duration,
		type: 'loop',
		perPage: dNum,
		perMove: move,
		gap: '0.25rem',
		arrows: false,
		pagination: false,
		autoHeight: true
	};

	const mobileOptions : Options = {
		autoplay: true,
		lazyLoad: 'nearby',
		interval: duration,
		type: 'loop',
		perPage: mNum,
		perMove: move,
		gap: '0.35rem',
		arrows: false,
		pagination: false,
		autoHeight: true
	};

</script>

<!-- Logo Slider -->
{#snippet slider(options : Options)}
	<Splide {options} aria-label="Logos Slider">
		{#each slice.primary.logos as item, i}
			{#if isFilled.image(item.logo)}
				<SplideSlide>
					{#if isFilled.link(item.logo_link)}
					<PrismicLink field={item.logo_link} class="w-full h-full">
						<span class="sr-only">{item.logo.alt ?? `Logo ${i + 1}`}</span>
						<div class="flex justify-center items-center px-6 pb-4 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition duration-300">
							<img src={item.logo.url} alt={item.logo.alt ?? `Logo ${i + 1}`} class="max-h-48 object-contain cursor-pointer" />
						</div>
					</PrismicLink>
					{:else}
						<span class="sr-only">{item.logo.alt ?? `Logo ${i + 1}`}</span>
						<div class="flex justify-center items-center px-6 pb-4 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition duration-300">
							<img src={item.logo.url} alt={item.logo.alt ?? `Logo ${i + 1}`} class="max-h-48 object-contain cursor-pointer" />
						</div>
					{/if}
				</SplideSlide>
			{/if}
		{/each}
	</Splide>
{/snippet}

{#if slice.variation === 'logosXl'}
	<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full mx-auto min-h-[40em] py-12 text-black logo-xl-wrapper">
		<!-- Text -->
		{#if isFilled.richText(slice.primary.title)}
			<div class="py-8 px-4 md:px-0 text-center text-balance">
				<div class="h1"><PrismicRichText field={slice.primary.title} /></div>
				{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4">{slice.primary.subtitle}</div>
				{/if}
			</div>
		{/if}

		<!-- Logos -->
		<div class="max-w-3xl h-fit mx-auto -mt-8 grid grid-cols-2 gap-1 pb-0 px-6">
			{#each slice.primary.logos as item, i}
				{#if isFilled.image(item.logo)}
					<div class="flex justify-center items-center grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition duration-300">
						{#if isFilled.link(item.logo_link)}
						<PrismicLink field={item.logo_link}>
							<span class="sr-only">{item.logo.alt ?? `Logo ${i + 1}`}</span>
							<img src={item.logo.url} alt={item.logo.alt ?? `Logo ${i + 1}`} class="h-full max-h-40 lg:max-h-48 object-cover cursor-pointer" />
						</PrismicLink>
						{:else}
							<img src={item.logo.url} alt={item.logo.alt ?? `Logo ${i + 1}`} class="h-full max-h-40 lg:max-h-48 object-cover cursor-pointer" />
						{/if}
					</div>
				{/if}
			{/each}
		</div>

		<div class="-mt-2 pb-8 px-4 md:px-0 text-center text-balance">
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-0 px-4 md:max-w-[65ch] text-black/75 text-pretty mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>
	</div>
</section>
{:else if slice.variation === 'logosSlider'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="fade-in w-full max-w-5xl mx-auto min-h-fit">
		<!-- Text -->
		{#if isFilled.keyText(slice.primary.title)}
			<div class="pb-12 px-4 md:px-0 text-center text-balance">
				<h2 class="h2">{slice.primary.title}</h2>
				{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4">{slice.primary.subtitle}</div>
				{/if}
				{#if isFilled.richText(slice.primary.description)}
				<div class="my-4 lg:mb-8 px-4 md:max-w-[32em] text-pretty mx-auto">
					<PrismicRichText field={slice.primary.description} />
				</div>
				{/if}
			</div>
		{/if}

		<!-- Logos -->
		 <div class="hidden md:block">
			{@render slider(mainOptions )}
		</div>
		<div class="block md:hidden">
			{@render slider(mobileOptions )}
		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto min-h-[25dvh]">
		<!-- Text -->
		{#if isFilled.keyText(slice.primary.title)}
			<div class="pb-12 px-4 md:px-0 text-center text-balance">
				<h2 class="h2">{slice.primary.title}</h2>
				{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4">{slice.primary.subtitle}</div>
				{/if}
				{#if isFilled.richText(slice.primary.description)}
				<div class="my-4 lg:mb-8 px-4 md:max-w-[32em] text-pretty mx-auto">
					<PrismicRichText field={slice.primary.description} />
				</div>
				{/if}
			</div>
		{/if}

		<!-- Logos -->
		<div class="max-w-4xl mx-auto grid grid-cols-3 md:grid-cols-4 gap-2 lg:grid-cols-6 pb-6">
			<!-- {@render squareBoxes()} -->

			{#each slice.primary.logos as item, i}
				{#if isFilled.image(item.logo)}
					<div class="flex justify-center items-center p-4 grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition duration-300">
						<img src={item.logo.url} alt={item.logo.alt ?? `Logo ${i + 1}`} class="max-h-18 object-contain cursor-pointer" />
					</div>
				{/if}
			{/each}
		</div>
	</div>
</section>
{/if}

<style>
	/* .logo-xl-wrapper {
        --clr-primary: var(--body-background-color);
        --clr-secondary: rgba(237, 233, 228, 0.25);
		--clr-tertiary: #ede9e4;

        --cl-gradient: linear-gradient(
            0deg,
            var(--clr-tertiary) 0%,
            var(--clr-tertiary) 65%,
			var(--clr-secondary) 95%,
            var(--clr-primary) 100%
        );

        background-color: var(--clr-secondary);
        background: var(--cl-gradient);
    } */
	@keyframes fadeIn {
		0% {
			opacity: 0;
		}
		100% {
			opacity: 1;
		}
	}
	.fade-in {
		opacity: 0; 
		animation-name: fadeIn; 
		animation-duration: 1s; 
		animation-delay: 4.5s; 
		animation-fill-mode: forwards;
		transition-timing-function: ease-out;
	}
</style>
