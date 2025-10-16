<script>
	import { isFilled } from "@prismicio/client";
	import Teaser from "./Teaser.svelte";
	import { PrismicLink, PrismicRichText } from "@prismicio/svelte";


    let {slice} = $props();
</script>

<div class="mb-6 lg:my-12">
    <div class="hero-wrapper w-full mx-auto bg-primary-500">
        <div class="min-h-full h-[110dvh] lg:h-[60dvh] relative flex justify-center items-center flex-row overflow-hidden">
            <Teaser slogan={(slice.primary.slogan)} />
        </div>
    </div>
    
    <!-- Hero Copy -->
    <!-- <div class="w-full bg-black text-surface-50 py-6">
        <div class="grid max-w-4xl mx-auto text-center px-4 py-12">
            {#if isFilled.richText(slice.primary.subtitle)}
                <div class="h1 text-balance"><PrismicRichText field={slice.primary.subtitle} /></div>
            {/if}

            {#if isFilled.link(slice.primary.cta) }
                <PrismicLink field={slice.primary.cta} class="inline-flex px-6 py-1 mt-12 mb-8 lg:mb-6 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200" />
            {/if}
            
            {#if isFilled.richText(slice.primary.description)}
                <div class="text-sm font-display tracking-wide text-balance px-6"><PrismicRichText field={slice.primary.description} /></div>
            {/if}
        </div>
    </div> -->

</div>

<style>
    .hero-wrapper {
        --clr-primary: #3aac74;
        --clr-secondary: #ede9e4;

        --cl-gradient: linear-gradient(
            45deg,
            var(--clr-secondary) 0%,
            var(--clr-primary) 50%,
            rgba(0, 0, 0, 1) 100%
        );

        background-color: var(--clr-secondary);
        background: var(--cl-gradient);
    }
</style>