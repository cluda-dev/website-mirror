<script>
	import { PrismicRichText } from "@prismicio/svelte";
	import Teaser from "./Teaser.svelte";


    let {slice} = $props();
</script>

<div class="hero-wrapper w-full mx-auto bg-primary-500 mb-6 lg:mb-12">
    <div class="min-h-full h-[110dvh] lg:h-[60em] relative flex justify-center items-center flex-row overflow-hidden">

        <Teaser slogan={(slice.primary.slogan)} />
        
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