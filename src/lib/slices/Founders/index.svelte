<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicLink, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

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
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 text-center lg:text-left">
				<div class="lg:col-span-5">
					{#if isFilled.keyText(slice.primary.title)}
						<div class="h1 lg:leading-12 text-balance text-white">{slice.primary.title}</div>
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

			<div class="grid md:grid-cols-3 gap-12 py-12">
				{#each slice.primary.founders as founder }
					<div class="founder group grid grid-cols-3 md:grid-cols-1 lg:grid-cols-3 gap-1 text-white min-h-[170px]">
						{#if isFilled.image(founder.avatar) }
							<PrismicImage field={founder.avatar} class="w-fit h-full lg:w-full lg:h-fit pb-0 md:pb-4 lg:pb-0 object-cover rounded-md" />
						{/if}
						<div class="col-span-2 pl-4 md:pl-0 lg:pl-4 -mt-1  ">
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

							<!-- Linkedin -->
							{#if isFilled.link(founder.linkedin) }
								<PrismicLink field={founder.linkedin} aria-label="LinkedIn Profile" target="_blank" rel="noopener noreferrer">
									<svg class="w-4 h-4 mt-4 cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
										<path d="M4.983 3.5c0 1.381-1.11 2.5-2.483 2.5S0 4.881 0 3.5 1.11 1 2.5 1s2.483 1.119 2.483 2.5ZM.2 8.999h4.566V24H.2V8.999ZM8.339 8.999h4.381v2.082h.063c.61-1.154 2.102-2.372 4.324-2.372C21.176 8.709 24 10.48 24 15.192V24h-4.566v-7.396c0-1.763-.032-4.029-2.457-4.029-2.46 0-2.836 1.922-2.836 3.909V24H8.339V8.999Z"/>
									</svg>
								</PrismicLink>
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
