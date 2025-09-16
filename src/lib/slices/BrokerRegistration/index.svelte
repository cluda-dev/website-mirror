<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, type SliceComponentProps } from '@prismicio/svelte';
	import ApiReg from './ApiReg.svelte';
	import Teaser from '$lib/components/Teaser.svelte';

	type Props = SliceComponentProps<Content.BrokerRegistrationSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-full min-h-[100dvh] grid items-center place-content-center">
		<div class="w-full max-w-7xl mx-auto min-h-fit h-full overflow-clip bg-surface-100 dark:bg-black">
			<div class="w-full grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em]">
				{#if isFilled.image(slice.primary.featured_image)}
					<div class="preview content-center justify-center">
						<PrismicImage field={slice.primary.featured_image} class="h-full object-cover" />
					</div>

					<!-- Temp TEASER PREVIEW -->
					<!-- <div class="preview content-center justify-center">
						<Teaser slogan={(slice.primary.slogan)} />
					</div> -->
				{:else}
					<div class="preview content-center justify-center">
						<Teaser slogan={(slice.primary.slogan)} />
					</div>
				{/if}
				<div class="text-balance content-center justify-center p-10">
					<div class="text-surface-500">
						<ApiReg />
					</div>
				</div>
				
			</div>
		</div>
	</div>
</section>
