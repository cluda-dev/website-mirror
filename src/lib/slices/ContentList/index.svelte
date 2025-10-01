<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import ContentList from './ContentList.svelte';

	type Props = SliceComponentProps<Content.ContentListSlice>;

	const { slice, items: initialItems }: Props = $props();

	let items = $state(initialItems);
	
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="green_gradient masked-noise w-full h-[100dvh] absolute -z-10">
		<div class="noisy">
            <!-- svg noise filter -->
            <svg style="display: none;">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                    <feBlend mode="screen" in="SourceGraphic" />
                </filter>
            </svg>  
        </div>
	</div>
	
	<div class="w-full max-w-7xl mx-auto">
		<div class="py-16 px-4 md:px-6 text-center text-black">
			{#if isFilled.keyText(slice.primary.title) }
				<!-- <h2 class="h1 mt-30">{slice.primary.title}</h2> -->
					<div class="h1 text-5xl xl:text-6xl mt-30"><strong>Cluda</strong> Insights</div>
			{/if}
			{#if isFilled.richText(slice.primary.subtitle) }
			<div class="h4 my-4 max-w-[44ch] text-balance mx-auto">
				<PrismicRichText field={slice.primary.subtitle}  />
			</div>
			{/if}
			{#if isFilled.richText(slice.primary.description) }
			<div class="my-4 lg:mb-8 max-w-[80ch] text-lg font-display text-balance mx-auto">
				<PrismicRichText field={slice.primary.description}  />
			</div>
			{/if}
			<div class="grid">
				<ContentList {items} />
			</div>
		</div>
	</div>
</section>

<style>
	.green_gradient {
        --clr-primary: #3aac74;
        --clr-secondary: #ede9e4;

        --cl-gradient: linear-gradient(0deg,rgba(237, 233, 228, 0.015) 0%, rgba(237, 233, 228, 0.15) 55%, rgba(58, 172, 116, 0.15) 68%, rgba(58, 172, 116, 0.35) 78%, rgba(58, 172, 116, 0.5) 85%, rgba(58, 172, 116, 0.75) 100%);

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
        width: 100%;
        height: 100dvh;
        pointer-events: none;
        z-index: -5;
    }

	.masked-noise {
		mask-image: linear-gradient(to bottom, black 0%, transparent 100%);
		/* For older browser compatibility */
		-webkit-mask-image: linear-gradient(to bottom, black 0%, transparent 100%);
	}
</style>
