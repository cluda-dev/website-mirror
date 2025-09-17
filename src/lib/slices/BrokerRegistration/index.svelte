<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, type SliceComponentProps } from '@prismicio/svelte';
	import ApiReg from './ApiReg.svelte';
	import Teaser from '$lib/components/Teaser.svelte';

	type Props = SliceComponentProps<Content.BrokerRegistrationSlice>;

	const { slice }: Props = $props();
</script>

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl h-[100dvh] grid mx-auto">
		<div class="w-full mx-auto overflow-clip bg-surface-100 dark:bg-black place-self-center lg:rounded-xl">
			<div class="w-full grid grid-cols-1 lg:grid-cols-2 gap-2 items-center content-center justify-center">
				{#if isFilled.image(slice.primary.featured_image)}
					<div class="preview content-center justify-center">
						<PrismicImage field={slice.primary.featured_image} class="w-full h-full object-cover bg-black" />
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
				<div class="text-balance content-center justify-center p-8">
					<div class="text-surface-500">
						<ApiReg />
					</div>
				</div>
				
			</div>
		</div>
	</div>
</section>
