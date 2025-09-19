<script lang="ts">
    import { onMount, onDestroy } from 'svelte';
    import { gsap } from 'gsap';
    import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
	import { PrismicImage, PrismicLink, PrismicRichText } from '@prismicio/svelte';

    let { data } = $props();

    // Registra o plugin do GSAP
    gsap.registerPlugin(ScrollTrigger);

    const items = data.primary.feature || [];
    let currentItem = $state(items[0]);
    let imageElement: HTMLImageElement;
    let contentElement: HTMLDivElement | null = null;

    onMount(() => {
    console.log(items);

    const preview = imageElement?.querySelector('.feature_preview') as HTMLElement | null;
    const headline = contentElement?.querySelector('.feature_text') as HTMLElement | null;
    const cta = contentElement?.querySelector('.feature_cta') as HTMLElement | null;

    const masterTimeline = gsap.timeline({
        scrollTrigger: {
            trigger: '.scroll-container',
            pin: true,
            scrub: 0.5,
            start: 'top top',
            end: `+=${items.length * window.innerHeight}`,
            snap: {
                snapTo: 1 / items.length,
                duration: 1,
                ease: "power1.inOut"
            },
            onSnapComplete: self => {
                // only runs once snap finishes
                const index = Math.round(self.progress * (items.length - 1));
                if (currentItem !== items[index]) {
                    const oldIndex = items.indexOf(currentItem);
                    currentItem = items[index];

                    // Animate content
                    gsap.fromTo(
                        contentElement,
                        { y: index > oldIndex ? 50 : -50, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.4 }
                    );
                    
                    gsap.fromTo(headline, {opacity: 0, yPercent: 50, delay:0.125}, {opacity: 1, yPercent: 0, duration: 0.75});
			        gsap.fromTo(cta, {opacity: 0, xPercent: -50, delay:0.75}, {opacity: 1, xPercent: 0, duration: 0.65});
                    gsap.fromTo(preview, {opacity: 0, scale: 2}, {opacity: 1, scale: 1, duration: 0.5});

                    // Animate image fade
                    gsap.fromTo(
                        '.preview',
                        { opacity: 0, scale: 0.95 },
                        { opacity: 1, scale:1,  duration: 0.4 }
                    );
                }
            }
        }
    });

    items.forEach(() => {
        masterTimeline.to({}, { duration: 1 });
    });
});


    onDestroy(() => {
        ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    });
</script>

<div class="w-full py-12">
    <div class="max-w-7xl mx-auto text-center md:-mb-24">
        <div class="h1 text-4xl text-black sticky mt-12 -mb-6">Special Features</div>
    </div>
    <div class="scroll-container w-full h-fit max-h-[100dvh] py-4 my-4 lg:py-0">
        <article class="w-full min-h-screen flex items-center justify-center">
            <div class="mx-4 lg:mx-8 w-full max-w-7xl">
                <div class="w-full mx-auto min-h-fit overflow-clip bg-black rounded-xl">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[35em] ">
                        <div bind:this={contentElement} class="text-left text-balance content-center justify-center p-10">
                            <div class="text-surface-500">
                                <div class="feature_title h2"><PrismicRichText field={currentItem.title} /></div>
                                <div class="feature_text my-4 lg:mb-8 lg:max-w-[80ch] text-sm lg:text-base text-balance mx-auto"><PrismicRichText field={currentItem.description} /></div>

                                <div class="feature_cta inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
                                    <PrismicLink field={currentItem.cta} />
                                </div>

                            </div>
                        </div>
                        <div class="preview content-center justify-center overflow-hidden">
                            <PrismicImage field={currentItem.featured_image} class="feature_preview h-full object-cover md:rounded-r-xl" />
                            <!-- <img 
                                bind:this={imageElement}
                                src="{currentItem.featured_image}" 
                                alt="{currentItem.title}" 
                                class="h-full object-cover md:rounded-r-xl" 
                            /> -->
                        </div>
                    </div>
                </div>
            </div>
        </article>
    </div>
</div>