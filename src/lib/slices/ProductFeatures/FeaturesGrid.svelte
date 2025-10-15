<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicLink, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
	import { onMount } from 'svelte';

	let {data} = $props();
    let featureEl: HTMLElement | null = null;

	onMount(() => {
		// GSAP Animations
		if (typeof window !== "undefined") {
			
			gsap.registerPlugin(ScrollTrigger);
			const feature = featureEl;
			const preview = featureEl?.querySelector('.feature_preview') as HTMLElement | null;
			const headline = featureEl?.querySelector('.feature_text') as HTMLElement | null;
			const cta = featureEl?.querySelector('.feature_cta') as HTMLElement | null;
		
			const masterTL = gsap.timeline({
				scrollTrigger: {
					trigger: feature,
					pin: true,
					scrub: 4,
					start: 'top center',
					end: '75% bottom',
					snap: {
						snapTo: 'labels', // snap to the closest label in the timeline
						duration: { min: 1, max: 5 }, // the snap animation should be at least 0.2 seconds, but no more than 3 seconds (determined by velocity)
						delay: 0.2, // wait 0.2 seconds from the last scroll event before doing the snapping
						ease: 'power4.inOut' // the ease of the snap animation ("power3" by default)
					},
					// markers: true
		
				}
			});
		
			masterTL
			.addLabel('bg')
			.fromTo(feature, {opacity: 0, scale: 0.2}, {opacity: 1, scale: 1, duration: 4})
			.addLabel('image')
			.fromTo(preview, {opacity: 0, scale: 2}, {opacity: 1, scale: 1, duration: 2})
			.addLabel('headline')
			.fromTo(headline, {opacity: 0, yPercent: 50}, {opacity: 1, yPercent: 0, duration: 3})
			.addLabel('cta')
			.fromTo(cta, {opacity: 0, xPercent: -50}, {opacity: 1, xPercent: 0, duration: 1.5})
			.addLabel('end');
		}});


</script>

{#snippet textContent()}
	{#if isFilled.richText(data.primary.title)}
		<div class="h1 lg:h2"><PrismicRichText field={data.primary.title} /></div>
	{/if}
	{#if isFilled.keyText(data.primary.subtitle)}
		<div class="h4 my-4">{data.primary.subtitle}</div>
	{/if}
	{#if isFilled.richText(data.primary.description)}
	<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
		<PrismicRichText field={data.primary.description} />
	</div>
	{/if}
{/snippet}

<div class="feature w-full max-w-7xl mx-auto min-h-fit overflow-clip bg-black rounded-xl" bind:this={featureEl}>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em] ">
        <div class="feature_text text-left text-balance content-center justify-center p-10">
            <div class="text-surface-500">
                <!-- Text -->
                {@render textContent()}
                <!-- Button -->
                <!-- <a href="https://app.cluda.ai/signup" target="_self">
                    <div class="feature_cta inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
                    Get Started
                    </div>
                </a> -->
				{#if isFilled.link(data.primary.cta) }
					<div class="feature_cta">
						<PrismicLink field={data.primary.cta} class="inline-flex px-6 py-1 mt-12 mb-8 lg:mb-6 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200" />
					</div>
				{/if}
            </div>
        </div>

		<!-- VIDEO -->
		{#if isFilled.linkToMedia(data.primary.featured_video)}
		<div class="feature_preview content-center justify-center">
			<video class="aspect-video object-cover md:rounded-l-xl"
                        oncontextmenu={(e) => e.preventDefault()}
						autoplay
                        playsInline
                        muted
                        loop
                        controlslist="nodownload noremoteplayback noplaybackrate">
				<source src={data.primary.featured_video.url} type="video/mp4" />
				Sorry... Your browser does not support the video tag.
			</video>
		</div>

		<!-- IMAGE -->
        {:else}
        <div class="feature_preview content-center justify-center">
            <PrismicImage field={data.primary.featured_image} class="h-full object-cover md:rounded-r-xl" />
        </div>
        {/if}
    </div>
</div>

