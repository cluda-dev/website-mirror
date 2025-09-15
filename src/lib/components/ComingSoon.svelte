<script>
	import { PrismicRichText } from "@prismicio/svelte";


    let {slice} = $props();
</script>

<div class="hero-wrapper w-full max-w-7xl mx-auto bg-primary-500 mb-6 lg:mb-12">
    <div class="noisy min-h-full h-[110dvh] relative flex justify-center items-center flex-row overflow-hidden">
        <!-- svg noise filter -->
        <svg style="display: none;">
            <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                <feBlend mode="screen" in="SourceGraphic" />
            </filter>
        </svg>
    
        <div class="logo-wrapper w-48 lg:w-64 h-fit mt-6 -ml-12 transition-all duration-200" aria-label="cluda logo" title={slice.primary.title}>
            <svg id="logo_cluda" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 2000 1200" fill="#ede9e4">
                <path id="c" class="st0" d="M985.21,361.68c119.11,0,208.15,70.54,233.59,175.77h-54.35c-23.13-82.1-97.14-128.36-179.24-128.36-123.73,0-211.62,94.83-211.62,245.16s80.95,241.69,204.68,241.69c89.04,0,163.05-50.88,188.49-126.05h54.35c-30.07,105.23-124.89,174.62-242.84,174.62-152.64,0-256.72-115.64-256.72-289.1s104.08-293.73,263.66-293.73Z"/>
                <rect id="line" class="st0" x="829.79" y="255.49" width="283.08" height="47.69"/>
                <rect id="dot" class="st0" x="1230.66" y="882.14" width="47.79" height="47.79"/>
            </svg>
        </div>
    
        <div class="slogan font-display prose-p:font-display prose-em:font-display-it text-3xl lg:text-4xl leading-8 lg:leading-10 mt-6 text-surface-400 transition-all duration-300">
             <!-- <PrismicRichText field={slice.primary.slogan} /> -->
              the ai<br/>built <em>by</em><br/> brokers, <em>for</em><br/> brokers.
        </div>

        <div class="absolute bottom-40 font-display text-2xl prose-p:font-display prose-em:font-display-it mt-6 text-surface-400 transition-all duration-300">Coming Soon</div>
        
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

    .noisy {

        -webkit-touch-callout: none; /* iOS Safari */
        -webkit-user-select: none; /* Safari */
        -khtml-user-select: none; /* Konqueror HTML */
        -moz-user-select: none; /* Old versions of Firefox */
        -ms-user-select: none; /* Internet Explorer/Edge */
        user-select: none;
    }

    .noisy::before {
        content: '';
        opacity: 0.5;
        mix-blend-mode: multiply;
        filter: url(#noise);
        position: absolute;
        top: 0;
        left: 0;
        width: 100dvw;
        height: 100%;
        pointer-events: none;
        z-index: 10;
    }

    .logo-wrapper, .slogan {
        /* filter: drop-shadow(0 0 0.75rem rgba(0, 0, 0, 0.5)); */
        z-index: 20;
    }

    .slogan {
        /* opacity: 0; */
        text-wrap: balance;
        overflow: visible;
    }
</style>