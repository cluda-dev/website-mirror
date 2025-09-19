<script lang="ts">
	import { CirclePlay } from '@lucide/svelte';
    import { isFilled, type Content } from '@prismicio/client';
    import { PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';
    import gsap from 'gsap';

    type Props = SliceComponentProps<Content.FeaturedVideoSlice>;

    const { slice }: Props = $props();
	let isButtonVisible = $state(true);

    import { onMount } from 'svelte';

    onMount(() => {
        const video = document.getElementById('meetCluda') as HTMLVideoElement | null;
        if (!video) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (video) {
                    if (entry.isIntersecting) {
                        video.play();
                    } else {
                        video.pause();
                    }
                }
            });
        }, { threshold: 0.75 }); // Adjust threshold as needed (0.5 means 50% of video visible)

        observer.observe(video);

            gsap.to('.video-toggle', {
                y: -10,
                repeat: -1,
                yoyo: true,
                ease: 'power1.inOut',
                duration: 1.5,
                delay: 2,
            });

        return () => {
            observer.disconnect();
        };
    });

    function toggleControlsAndUnmute() {
		isButtonVisible = false;
        const video = document.getElementById('meetCluda') as HTMLVideoElement | null;
        if (video) {
            video.controls = !video.controls; // Toggles controls on and off
            video.muted = false; // Unmutes the video
        }
    }
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
    <div class="w-full max-w-7xl mx-auto h-fit">
        <div class="py-8 px-4 md:px-0 text-center text-balance text-black">
            {#if isFilled.keyText(slice.primary.title)}
                <div class="h1">{slice.primary.title}</div>
            {/if}
            {#if isFilled.keyText(slice.primary.subtitle)}
                <div class="h4 my-4">{slice.primary.subtitle}</div>
            {/if}
            {#if isFilled.richText(slice.primary.description)}
            <div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
                <PrismicRichText field={slice.primary.description} />
            </div>
            {/if}

            {#if isFilled.linkToMedia(slice.primary.video)}
                <div class="relative preview mt-8 md:px-8 lg:px-0">
                    <video
                        id="meetCluda"
                        oncontextmenu={(e) => e.preventDefault()}
                        playsInline
                        muted
                        loop
                        controlslist="nodownload noremoteplayback noplaybackrate"
                        poster={(slice.primary.video_poster.url)}
                        class="rounded-xl"
                    >
                        <source src={slice.primary.video.url} type="video/mp4" />
                    </video>
					{#if isButtonVisible}
					<div class="video-toggle absolute bottom-0 w-full grid items-center place-content-center">
						<button
							class="scale-75 md:scale-100 flex -mb-4 lg:mb-6 px-7 py-2 bg-primary-500 text-white rounded-full hover:bg-primary-600 transition-colors duration-300"
							onclick={toggleControlsAndUnmute}
						>
							<CirclePlay size="24" class="-ml-2 mr-4" />
							Toggle Controls & Unmute
						</button>
					</div>
					{/if}
                </div>
            {/if}
        </div>
    </div>
</section>