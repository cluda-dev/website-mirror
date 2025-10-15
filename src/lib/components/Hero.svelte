<script>
	import { PrismicRichText } from "@prismicio/svelte";
	import Teaser from "./Teaser.svelte";


    let {slice} = $props();
</script>

<div class="mb-6 lg:my-12">
    <div class="hero-wrapper w-full mx-auto bg-primary-500">
        <div class="min-h-full h-[110dvh] lg:h-[60dvh] relative flex justify-center items-center flex-row overflow-hidden">
            <Teaser slogan={(slice.primary.slogan)} />
        </div>
    </div>
    
    <!-- Hero Copy -->
    <div class="w-full bg-black text-surface-50 py-6">
        <div class="grid max-w-4xl mx-auto text-center px-4 py-12">
            <div class="h1 text-balance">Cluda turns hours of policy review into minutes — <em>with precision you can trust.</em></div>
            <button class="inline-flex px-6 py-1 mt-12 mb-8 lg:mb-6 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200">Get Started</button>
            <div class="text-sm font-display tracking-wide text-balance px-6">Your first 100 credits cover up to <span class="font-medium">25 policy comparisons</span>.</div>
        </div>
    </div>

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