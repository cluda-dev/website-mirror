<script lang="ts">
	import { isFilled } from "@prismicio/client";
	import { PrismicRichText } from "@prismicio/svelte";
    import gsap from "gsap";
	import MotionPathPlugin from "gsap/dist/MotionPathPlugin";
	import SplitText from "gsap/dist/SplitText";

    let {slogan} = $props()

    if (typeof window !== "undefined") {
		document.fonts.ready.then(() => {
		// === GSAP PLUGINS ===
		gsap.registerPlugin(MotionPathPlugin, SplitText);

		// === ELEMENTS ===
		const c = document.querySelector('#teaser_c') as SVGPathElement;
		const line = document.querySelector('#teaser_line');
		const dot = document.querySelector('#teaser_dot');
		const slogan = document.querySelector('.slogan');
		const noisyEl = document.querySelector('.teaser-wrapper');

		// === HELPERS ===
		const length = c.getTotalLength();
		let showing = true;

		function resetShapes() {
			gsap.set(c, {
				stroke: '#ede9e4',
				fill: 'none',
				opacity: 1,
				strokeDasharray: length,
				strokeDashoffset: length,
			});
			gsap.set([line, dot], { opacity: 0, x: 0, y: 0 });
		}

		function disableClicks() {
			if (noisyEl) {
				noisyEl.removeEventListener('click', handleClick);
				noisyEl.style.cursor = 'default';
			}
		}

		function enableClicks() {
			if (noisyEl) {
				noisyEl.addEventListener('click', handleClick);
				noisyEl.style.cursor = 'pointer';
			}
		}

		function awaitToRestart() {
			setTimeout(() => {
				showing = !showing;
				resetShapes();
				tlIn.restart();
			}, 2000);
		}

		function showSlogan() {
			if (slogan) {
				slogan.style.opacity = 1;
			}
		}

		// === INTRO ANIMATION ===
		const tlIn = gsap.timeline({
			defaults: { ease: 'power1.inOut' },
			paused: true,
		});

		tlIn
		// Reveal "c"
		.to(c, { strokeDashoffset: 0, duration: 1 })
		.to(c, { fill: '#ede9e4' }, '-=0.5')
		// Slide in line
		.fromTo(
			line,
			{ x: -100, width: 0, opacity: 0 },
			{ x: 0, width: 283, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
		)
		// Drop in dot
		.fromTo(
			dot,
			{ y: -300, opacity: 0 },
			{
				y: 0,
				opacity: 1,
				duration: 0.75,
				ease: 'bounce.out',
				onComplete: () => {
					tlSlogan.restart();
					showSlogan();
				},
			}
		);

		// === EXIT ANIMATION ===
		const tlOut = gsap.timeline({
			paused: true,
			defaults: { ease: 'power1.inOut' },
		});

		const lineBottom =
			line ? parseFloat(line.getAttribute('y') ?? '0') + parseFloat(line.getAttribute('height') ?? '0') : 0;
		const dotBottom =
			dot ? parseFloat(dot.getAttribute('y') ?? '0') + parseFloat(dot.getAttribute('height') ?? '0') : 0;
		const verticalDistance = dotBottom - lineBottom;

		tlOut
			.to(c, { opacity: 0, duration: 0.5 }) // Fade out C
			.to(
				line,
				{ y: `+=${verticalDistance}`, duration: 0.25, ease: 'circ.out' },
				'-=0.25'
			)
			.to(line, {
				x: 520,
				width: 0,
				opacity: 0,
				duration: 0.5,
				ease: 'power3.in',
			}) // Slide out line
			.to(dot, {
					x: 100,
					opacity: 0,
					duration: 0.35,
					ease: 'power3.in',
					onComplete: () => tlSloganOut.play(),
				},
				'-=0.2'
			);

		// === TEXT ANIMATIONS ===
		const tlSlogan = gsap.timeline({ paused: true });
		const tlSloganOut = gsap.timeline({ paused: true });
		const sloganSplit = new SplitText(slogan, { type: 'words,chars' });
		const { words } = sloganSplit;

		tlSlogan.from(words, {
			duration: 1,
			x: -100,
			autoAlpha: 0,
			stagger: 0.05,
			ease: 'power4.out',
			onComplete: () => {
				tlSloganOut.pause(0);
				enableClicks();
			},
			onReverseComplete: () => { tlSlogan.pause(0); },
		});

		tlSloganOut.to(words, {
			opacity: 0,
			x: 50,
			autoAlpha: 0,
			stagger: 0.08,
			duration: 0.8,
			ease: 'power4.out',
			onComplete: () => {
				tlSloganOut.revert();
				tlSlogan.pause(0);
				awaitToRestart();
				disableClicks();
			},
			onReverseComplete: () => { tlSloganOut.pause(0); },
		});

		// === INTERACTION ===
		function handleClick() {
			if (showing) {
				tlOut.restart();
			} else {
				resetShapes();
				tlIn.restart();
			}
			showing = !showing;
			disableClicks();
		}

		// === START ===
		resetShapes();
		tlIn.play();
	});
    }

    

</script>

<div class="teaser-wrapper w-full min-h-64 h-full mx-auto bg-primary-500 text-surface-100">
    <div class="flex relative h-full justify-center content-center items-center overflow-clip">
        <div class="noisy">
            <!-- svg noise filter -->
            <svg style="display: none;">
                <filter id="noise">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                    <feBlend mode="screen" in="SourceGraphic" />
                </filter>
            </svg>  
        </div>

        <div class="logo z-20 w-48 lg:w-64 h-fit mt-0 lg:mt-4 -ml-16 lg:-ml-22 transition-all duration-200" aria-label="cluda logo" title="Cluda">
            <svg id="logo_cluda" xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 2000 1200" fill="#ede9e4">
                <path id="teaser_c" class="st0" d="M985.21,361.68c119.11,0,208.15,70.54,233.59,175.77h-54.35c-23.13-82.1-97.14-128.36-179.24-128.36-123.73,0-211.62,94.83-211.62,245.16s80.95,241.69,204.68,241.69c89.04,0,163.05-50.88,188.49-126.05h54.35c-30.07,105.23-124.89,174.62-242.84,174.62-152.64,0-256.72-115.64-256.72-289.1s104.08-293.73,263.66-293.73Z"/>
                <rect id="teaser_line" class="st0" x="829.79" y="255.49" width="283.08" height="47.69"/>
                <rect id="teaser_dot" class="st0" x="1230.66" y="882.14" width="47.79" height="47.79"/>
            </svg>
        </div>

        {#if isFilled.richText(slogan)}
            <div class="slogan select-none z-20 font-display prose-p:font-display prose-em:font-display-it text-3xl lg:text-4xl leading-8 lg:leading-10 lg:mt-4 -ml-4 lg:-ml-8 text-surface-400 transition-all duration-300">
                <PrismicRichText field={slogan} />
            </div>
        {/if}
    </div>
</div>

<style>
    .teaser-wrapper {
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
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 5;
    }

	.logo #teaser_c, .logo #teaser_line, .logo #teaser_dot, .slogan {
		opacity: 0;
		will-change: transform, opacity;
	}
</style>