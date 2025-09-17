<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.ProductFeaturesSlice>;

	const { slice }: Props = $props();
</script>

{#snippet textContent()}
	{#if isFilled.richText(slice.primary.title)}
		<div class="h1 lg:h2"><PrismicRichText field={slice.primary.title} /></div>
	{/if}
	{#if isFilled.keyText(slice.primary.subtitle)}
		<div class="h4 my-4">{slice.primary.subtitle}</div>
	{/if}
	{#if isFilled.richText(slice.primary.description)}
	<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
		<PrismicRichText field={slice.primary.description} />
	</div>
	{/if}
{/snippet}

{#snippet btn()}
	<div class="btn btn-sm mt-6 py-2 md:px-4 font-medium text-surface-100 border-1 rounded-full hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
		Get Started
		<div class="icon ml-4 self-center">
			<ArrowRight size={18} />
		</div>
	</div>
{/snippet}

{#if slice.variation === 'gridLeft'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-4 lg:mx-8 my-12">
		<div class="w-full max-w-7xl mx-auto min-h-fit overflow-clip bg-black rounded-xl">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em] ">
				<div class="text-left text-balance content-center justify-center p-10">
					<div class="text-surface-500">
						<!-- Text -->
						{@render textContent()}
						<!-- Button -->
						<a href="https://app.cluda.ai/signup" target="_self">
							<!-- {@render btn()} -->
							 <div class="inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
								Get Started
							 </div>
						</a>
					</div>
				</div>
				{#if isFilled.image(slice.primary.featured_image)}
				<div class="preview content-center justify-center">
					<PrismicImage field={slice.primary.featured_image} class="h-full object-cover md:rounded-r-xl" />
				</div>
				{/if}
			</div>
		</div>
	</div>
</section>
{:else if slice.variation === 'gridRight'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="mx-4 lg:mx-8 my-12">
		<div class="w-full max-w-7xl mx-auto min-h-fit overflow-clip bg-black rounded-xl">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-2 min-h-[25em]">
				{#if isFilled.image(slice.primary.featured_image)}
				<div class="preview content-center justify-center">
					<PrismicImage field={slice.primary.featured_image} class="h-full object-cover md:rounded-l-xl" />
				</div>
				{/if}
				<div class="text-balance content-center justify-center p-10">
					<div class="md:text-right text-surface-500">
						<!-- Text -->
						{@render textContent()}
						<div class="md:place-self-end">
							<!-- Button -->
							<a href="https://app.cluda.ai/signup" target="_self">
								<!-- {@render btn()} -->
								<div class="inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
									Get Started
								</div>
							</a>
						</div>
					</div>
				</div>
				
			</div>
		</div>
	</div>
</section>
{:else if slice.variation === 'dark'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-fit py-4 bg-black/85">
		<div class="py-8 max-w-7xl mx-auto px-4 md:px-0 text-center text-balance">
			{#if isFilled.richText(slice.primary.title)}
				<div class="h1 text-surface-50"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 text-surface-300">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 max-w-[80ch] text-surface-500 text-balance mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}

			{#if isFilled.image(slice.primary.featured_image)}
			<div class="preview mt-8 md:px-8 lg:px-0">
				<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
			</div>
			{/if}
		</div>
	</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-7xl mx-auto h-fit">
		<div class="py-8 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.richText(slice.primary.title)}
			<div class="h1"><PrismicRichText field={slice.primary.title} /></div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
				<PrismicRichText field={slice.primary.description} />
			</div>
			{/if}

			{#if isFilled.image(slice.primary.featured_image)}
			<div class="preview mt-8 md:px-8 lg:px-0">
				<PrismicImage field={slice.primary.featured_image} class="rounded-xl object-cover" />
			</div>
			{/if}
		</div>
	</div>
</section>
{/if}