<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.FoundersSlice>;

	const { slice }: Props = $props();
</script>

{#snippet bodyContent(field: any)}
	<div class="content mt-8 mb-4 text-black/85 text-pretty tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h2:text-balance prose-h3:text-xl prose-h3:text-balance prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:text-lg prose-p:text-balance prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full h-fit py-12 bg-surface-100">
		<div class="max-w-7xl mx-auto pt-12 pb-4 px-4 md:px-0 text-center text-balance text-black">
			{#if isFilled.keyText(slice.primary.title)}
				<div class="h1">{slice.primary.title}</div>
			{/if}
			{#if isFilled.keyText(slice.primary.subtitle)}
				<div class="h4 my-4 text-balance">{slice.primary.subtitle}</div>
			{/if}
			{#if isFilled.richText(slice.primary.description)}
			<div class="my-4 max-w-[80ch] text-balance mx-auto">
				<!-- <PrismicRichText field={slice.primary.description} /> -->
				{@render bodyContent(slice.primary.description)}
			</div>
			{/if}
			<div class="h2 py-6">Founders</div>
		</div>

		<div class="w-full max-w-lg lg:max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 p-6 md:py-4">
			{#each slice.primary.founders as founder }
			<!-- <div class="founder card group p-4 bg-black text-surface-600">
				{#if isFilled.image(founder.avatar) }
					<PrismicImage field={founder.avatar} class="mx-auto mb-4 w-full h-fit rounded-md" />
				{/if}
				{#if isFilled.keyText(founder.name) }
					<div class="h3 lg:h4 text-surface-50">{founder.name}</div>
				{/if}
				{#if isFilled.keyText(founder.position) }
					<div class="h6 text-sm text-primary-300">{founder.position}</div>
				{/if}
				{#if isFilled.richText(founder.quote) }
				<div class="text-sm pt-4 pb-2 text-pretty">
					<PrismicRichText field={founder.quote} />
				</div>
				{/if}
			</div> -->
			
			<div class="founder card group grid grid-cols-3 p-4 bg-black text-surface-600">
				{#if isFilled.image(founder.avatar) }
					<PrismicImage field={founder.avatar} class="w-full h-fit rounded-md" />
				{/if}
				<div class="col-span-2 pl-4">
					{#if isFilled.keyText(founder.name) }
						<div class="h3 lg:h4 text-white">{founder.name}</div>
					{/if}
					{#if isFilled.keyText(founder.position) }
						<div class="h6 text-sm text-primary-300">{founder.position}</div>
					{/if}
					{#if isFilled.richText(founder.quote) }
					<div class="text-sm pt-2 text-pretty line-clamp-3 overflow-hidden">
						<PrismicRichText field={founder.quote} />
					</div>
					{/if}
				</div>
			</div>
			{/each}
		</div>

		{#if isFilled.richText(slice.primary.after_founders)}
		<div class="pt-12 pb-4 px-4 md:px-0 text-center text-balance text-black">
			<div class="my-4 max-w-[80ch] text-balance mx-auto">
				{@render bodyContent(slice.primary.after_founders)}
			</div>
		</div>
		{/if}

		<div class="max-w-7xl mx-auto pt-6 pb-4 px-4 md:px-0 text-center text-balance text-black">
			<div class="h2">Ready to save hours this week?</div>
			<div class="mt-8">
				<!-- Button -->
				<a href="https://app.cluda.ai/signup" target="_self">
					<div class="feature_cta inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200">
					Get Started
					</div>
				</a>
				<div class="font-display tracking-wide text-balance px-6 mt-4">100 credits <strong>on us</strong>.</div>
			</div>

		</div>

	</div>
</section>
