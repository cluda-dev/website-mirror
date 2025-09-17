<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicLink, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
	import ApiInput from '$lib/components/ApiInput.svelte';

	import gsap from "gsap";
	import SplitText from "gsap/dist/SplitText";

	type Props = SliceComponentProps<Content.GetStartedSlice>;

	const { slice }: Props = $props();

	// GSAP Animations
	if (typeof window !== "undefined") {
		document.fonts.ready.then(() => {
		// === GSAP PLUGINS ===
		gsap.registerPlugin(SplitText);
		const headline = document.querySelector('#headline') as HTMLElement | null;
		const description = document.querySelector('#description') as HTMLElement | null;
		const cta = document.querySelector('#cta') as HTMLElement | null;

		// === TEXT ANIMATIONS ===
		const tlHeadline = gsap.timeline({ paused: true });
		const headlineSplit = new SplitText(headline, { type: 'words, chars' });

		const tlDescription = gsap.timeline({ paused: true });
		const descriptionSplit = new SplitText(description, { type: 'words' });

		const tlCTA = gsap.timeline({ paused: true });

		tlHeadline.fromTo(headlineSplit.words, 
		{opacity: 0, y: gsap.utils.random(-100, 100)}, 
		{opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power4.out', onComplete: () => {
				tlHeadline.revert();
				tlDescription.play();
			},
			onReverseComplete: () => { tlHeadline.pause(0); },
		});
	

		// tlHeadline.from(headlineSplit.words, {
		// 	duration: 1,
		// 	y: gsap.utils.random(-100, 100),
		// 	delay: 1,
		// 	autoAlpha: 0,
		// 	stagger: 0.05,
		// 	ease: 'power4.out',
		// 	onComplete: () => {
		// 		tlHeadline.revert();
		// 		tlDescription.play();
		// 	},
		// 	onReverseComplete: () => { tlHeadline.pause(0); },
		// });

		tlDescription.fromTo(descriptionSplit.words, 
		{opacity: 0, y: gsap.utils.random(-100, 100)}, 
		{opacity: 1, y: 0, duration: 1, stagger: 0.05, ease: 'power4.out', onComplete: () => {
				tlDescription.revert();
				tlCTA.play();
			},
			onReverseComplete: () => { tlDescription.pause(0); },
		});
		
		// tlDescription.from(descriptionSplit.words, {
		// 	duration: 1,
		// 	autoAlpha: 0,
		// 	stagger: 0.125,
		// 	ease: 'power4.out',
		// 	onComplete: () => {
		// 		tlDescription.revert();
		// 		tlCTA.play();
		// 	},
		// 	onReverseComplete: () => { tlDescription.pause(0); },
		// });

		tlCTA.fromTo(cta, {y:30, opacity:0}, {y:0, opacity: 1, ease: 'circ.out', onComplete: () => {
				tlCTA.revert();},
			onReverseComplete: () => { tlCTA.pause(0); },})

		tlHeadline.play();


		})
	};
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="green_gradient w-full mx-auto min-h-[36em] h-[65dvh] pt-30 md:pt-20 grid place-content-center content-center">

		<!-- <div class="inline-flex justify-center pt-6 lg:pt-10 mb-2">
			<LogoFull color={'fill-primary-500'} size={'w-60 lg:w-72'} />
		</div> -->

		{#if isFilled.keyText(slice.primary.cta_label)}

			<button class="flex justify-end gap-1 min-w-fit max-w-0.5 bg-black hover:bg-primary-600 text-surface-500 text-sm px-6 py-1 rounded-full mx-auto">
				<span class="text-left">
					{slice.primary.cta_label}
				</span>
				<div class="icon ml-4 self-center">
					<ArrowRight size={18} />
				</div>
			</button>

		{/if}

		<div class="pt-8 px-4 md:px-0 mb-4 text-center text-black">
			{#if isFilled.richText(slice.primary.title)}
				<div id="headline" class="h1 text-5xl xl:text-6xl text-balance pb-2 prose-em:font-display-it"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div id="subtitle" class="h4 my-4">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div id="description" class="my-4 lg:mb-8 px-4 md:max-w-[32em] text-lg text-pretty mx-auto font-display tracking-wide text-black">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}
		</div>

		<div id="cta" class="px-4 mx-auto">
			{#if isFilled.link(slice.primary.cta)}
				<div class="inline-flex min-w-fit bg-primary-600 lg:bg-black hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
					<PrismicLink field={slice.primary.cta} class="flex justify-center px-7 py-1" />
				</div>
			{:else}
                <ApiInput />
			{/if}

		</div>

	</div>
</section>

<style>
	.green_gradient {
        --clr-primary: #3aac74;
        --clr-secondary: #ede9e4;

        --cl-gradient: linear-gradient(0deg,rgba(237, 233, 228, 0.015) 0%, rgba(237, 233, 228, 0.15) 55%, rgba(58, 172, 116, 0.15) 68%, rgba(58, 172, 116, 0.35) 78%, rgba(58, 172, 116, 0.5) 85%, rgba(58, 172, 116, 0.75) 95%, rgba(5, 5, 5, 0.85) 100%);

        background-color: var(--clr-secondary);
        background: var(--cl-gradient);
    }
</style>
