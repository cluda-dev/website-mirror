<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.FoundersSlice>;

	const { slice }: Props = $props();
</script>

{#snippet bodyContent(field: any)}
	<div class="content tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h2:text-balance prose-h3:text-xl prose-h3:text-balance prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:text-lg prose-p:text-pretty prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full bg-black/85 py-12">
		<div class="max-w-6xl mx-auto pt-6 px-6 xl:px-0">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-12 text-center lg:text-left">
				<div class="lg:col-span-5">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 leading-12 text-balance text-white">{slice.primary.title}</div>
					{/if}
					{#if isFilled.keyText(slice.primary.subtitle)}
						<div class="my-4 text-xl text-balance uppercase font-medium text-primary-500">{slice.primary.subtitle}</div>
					{/if}
				</div>
				<div class="lg:col-span-7 lg:place-self-end">
					{#if isFilled.richText(slice.primary.description)}
					<div class="text-white max-w-[50ch] mx-auto">
						{@render bodyContent(slice.primary.description)}
					</div>
					{/if}
				</div>

			</div>

			<div class="grid md:grid-cols-2 gap-12 lg:gap-24 py-12">
				{#each slice.primary.founders as founder }
					<div class="founder group grid grid-cols-3 text-white">
						{#if isFilled.image(founder.avatar) }
							<PrismicImage field={founder.avatar} class="w-full h-fit rounded-md" />
						{/if}
						<div class="col-span-2 pl-4">
							{#if isFilled.keyText(founder.name) }
								<div class="h3 lg:h4 text-white">{founder.name}</div>
							{/if}
							{#if isFilled.keyText(founder.position) }
								<div class="h6 text-sm text-primary-400">{founder.position}</div>
							{/if}
							{#if isFilled.richText(founder.quote) }
							<div class="text-md font-display pt-2 text-pretty line-clamp-3 overflow-hidden max-w-[24ch]">
								<PrismicRichText field={founder.quote} />
							</div>
							{/if}
						</div>
					</div>
				{/each}
			</div>

			{#if isFilled.richText(slice.primary.after_founders)}
			<div class="pt-12 pb-4 px-4 md:px-0 text-center text-balance text-white">
				<div class="my-4 max-w-[60ch] text-balance mx-auto">
					{@render bodyContent(slice.primary.after_founders)}
				</div>
			</div>
			{/if}
		</div>

	</div>
	<div class="w-full h-fit py-12 bg-surface-100">

		<div class="max-w-7xl mx-auto pt-6 pb-12 px-4 md:px-0 text-center text-balance text-black">
			<div class="h1">Ready to save hours this week?</div>
			<div class="mt-12">
				<!-- Button -->
				<a href="https://app.cluda.ai/signup" target="_self">
					<div class="feature_cta inline-flex px-8 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto transition-all duration-200">
					Get Started — 100 credits on us.
					</div>
				</a>
				<!-- <div class="font-display tracking-wide text-balance px-6 mt-4">100 credits <strong>on us</strong>.</div> -->
			</div>

		</div>

	</div>
</section>
