<script lang="ts">
	import { ArrowDown, ArrowUp } from "@lucide/svelte";
	import { isFilled } from "@prismicio/client";
	import { PrismicImage, PrismicRichText } from "@prismicio/svelte";
	import { Accordion, AccordionItem } from "flowbite-svelte";
	/** @type {any[]} */
	const { data } = $props();

	const accordionData = data.primary.feature;    

	let activeAccordion = $state(0);

	$effect(() => {
		const activeContent = document.querySelector('.accordion.active .accordion-content');
		if (activeContent) {
            `${activeContent.scrollHeight}px`;
		}
	});

	function handleClick(index: number) {
		activeAccordion = activeAccordion === index ? -1 : index
	}
</script>

<div class="wrapper w-full max-w-7xl md:min-h-fit mx-auto">
    <div class="min-h-[50dvh] grid grid-cols-2 gap-6 justify-center items-center content-center px-8 py-6 mb-16">
		<div class="w-full h-fit col-span-2 md:col-span-1 flex justify-center items-center">
            {#if isFilled.linkToMedia(data.primary.featured_video)}
                <video class="aspect-square object-cover rounded-xl"
							oncontextmenu={(e) => e.preventDefault()}
							autoplay
							playsInline
							muted
							loop
							controlslist="nodownload noremoteplayback noplaybackrate">
					<source src={data.primary.featured_video.url} type="video/mp4" />
					Sorry... Your browser does not support the video tag.
				</video>
            {/if}
		</div>

		<div class="col-span-2 md:col-span-1">
			<Accordion flush>
				{#each accordionData as item, index}
					{#if index === 0}
						<AccordionItem open classes={{ button: "border-0", content: "border-0 pt-0" }}>
							{#snippet header()}
								{#if isFilled.richText(item.title)}
									<div class="h4 text-left text-surface-50 group:border-b-0">
										<div onclick={() => handleClick(index)}>
											<PrismicRichText field={item.title} />
										</div>
									</div>
								{/if}
							{/snippet}
							{#snippet arrowup()}
								<ArrowUp class="text-surface-50" />
							{/snippet}
							{#snippet arrowdown()}
								<ArrowDown class="text-surface-50" />
							{/snippet}
							{#if isFilled.richText(item.description)}
								<div
									class="my-4 lg:mb-8 pb-6 px-4 max-w-[65ch] font-display text-sm text-surface-100/85 group:border-b-0 lg:px-8 text-pretty tracking-wide prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:my-4 prose-a:hover:underline prose-a:text-primary-300 hover:prose-a:text-primary-100 prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50"
								>
									<PrismicRichText field={item.description} />
								</div>
							{/if}
							{#if isFilled.image(item.featured_image)}	
								<div class="md:hidden">
									<PrismicImage field={item.featured_image} class="aspect-square rounded-xl object-cover" />
								</div>
							{/if}
						</AccordionItem>
					{:else}
						<AccordionItem classes={{ button: "border-0", content: "border-0 pt-0" }}>
							{#snippet header()}
								{#if isFilled.richText(item.title)}
									<div class="h4 text-left text-surface-50 group:border-b-0">
										<div onclick={() => handleClick(index)}>
											<PrismicRichText field={item.title} />
										</div>
									</div>
								{/if}
							{/snippet}
							{#snippet arrowup()}
								<ArrowUp class="text-surface-50" />
							{/snippet}
							{#snippet arrowdown()}
								<ArrowDown class="text-surface-50" />
							{/snippet}
							{#if isFilled.richText(item.description)}
								<div
									class="my-4 lg:mb-8 pb-6 px-4 max-w-[65ch] font-display text-sm text-surface-100/85 group:border-b-0 lg:px-8 text-pretty tracking-wide prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:text-base prose-h6:text-base prose-p:my-4 prose-a:hover:underline prose-a:text-primary-300 hover:prose-a:text-primary-100 prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-li:list-disc prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50"
								>
									<PrismicRichText field={item.description} />
								</div>
							{/if}
							{#if isFilled.image(item.featured_image)}	
								<div class="md:hidden">
									<PrismicImage field={item.featured_image} class="aspect-square rounded-xl object-cover" />
								</div>
							{/if}
						</AccordionItem>
					{/if}
				{/each}
		
			</Accordion>
		</div>
	</div>
</div>
