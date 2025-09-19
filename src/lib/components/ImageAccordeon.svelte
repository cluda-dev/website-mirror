<script lang="ts">
	import { ArrowDown, ArrowUp } from "@lucide/svelte";
	import { isFilled } from "@prismicio/client";
	import { PrismicImage, PrismicRichText } from "@prismicio/svelte";
	import { Accordion, AccordionItem } from "flowbite-svelte";
	/** @type {any[]} */
	const { data } = $props();
	// 	{
	// 		title: 'Accordion title',
	// 		content: 'Accordion content',
	// 		image: 'https://sudip-bhowmick.github.io/images/img/01.jpg'
	// 	},
	// 	{
	// 		title: 'Another title',
	// 		content: 'Another content',
	// 		image: 'https://sudip-bhowmick.github.io/images/img/02.jpg'
	// 	},
    //     {
	// 		title: 'Yet other content',
	// 		content: 'Some text with a few more words to how it the behaviors...',
	// 		image: 'https://sudip-bhowmick.github.io/images/img/01.jpg'
	// 	}
	// ];

	const accordionData = data.primary.feature;    
	const items = accordionData;

	let activeIndex = $state(0);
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

<div class="wrapper w-full max-w-7xl mx-auto">
    <div class="grid grid-cols-2 gap-6 justify-center items-center content-center px-8 py-6 mb-16">
		<div class="w-full h-fit relative accordion">
			{#each accordionData as item, index}
				<div class="accordion_images opacity-0 absolute top-0 left-0 w-full h-full p-6 flex justify-center items-center transition duration-300" class:opacity-100={activeAccordion === index}>

					<PrismicImage field={item.featured_image} class={`aspect-square object-cover rounded-2xl ${activeAccordion === index ? ' active' : ''}`} />

				</div>
			{/each}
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
									class="my-4 lg:mb-8 pb-6 px-4 max-w-[80ch] text-sm text-surface-100/85 text-balance mx-auto group:border-b-0"
								>
									<PrismicRichText field={item.description} />
								</div>
							{/if}
							<div class="md:hidden">
								<PrismicImage field={item.featured_image} class="aspect-square rounded-xl object-cover" />
							</div>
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
									class="my-4 lg:mb-8 pb-6 px-4 max-w-[80ch] text-sm text-surface-100/85 text-balance mx-auto group:border-b-0"
								>
									<PrismicRichText field={item.description} />
								</div>
							{/if}
							<div class="md:hidden">
								<PrismicImage field={item.featured_image} class="aspect-square rounded-xl object-cover" />
							</div>
						</AccordionItem>
					{/if}
				{/each}
		
			</Accordion>
		</div>
		<!-- <div class="w-full">
			{#each accordionData as item, index}
				<div class="accordion w-full my-4 overflow-hidden md:overflow-auto bg-black/85 rounded-xl transition-all duration-200" class:accordion_active={activeAccordion === index}>
					<button
					onclick={() => (activeAccordion = activeAccordion === index ? -1 : index)}>
					<div class="accordion_intro relative p-2 cursor-pointer">
						<h4 class="h3 text-2xl">{item.title}</h4>
					</div>
					<div class="accordion_content">
						<img src={item.image} class="aspect-square object-cover md:hidden" alt="Accordion" />
						<p class="font-display p-6">{item.content}</p>
					</div>
					</button>
				</div>
			{/each}
		</div>	 -->
	</div>
</div>

<style>

	@media (max-width: 767px) {
		.accordion_images {
			display: none;
		}
	}
	/* .accordion_images img {
		opacity: 0;
		transition: 0.3s;
	}
	.accordion_images img:not(:first-child) {
		position: absolute;
		top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
	}
	.accordion_images img.active {
		opacity: 1;
	}

	.accordion_content {
		padding: 0 20px;
		max-height: 0;
		overflow: hidden;
		will-change: max-height;
		transition: all 0.25s ease-out;
		opacity: 0;
	}

	.accordion_active .accordion_content {
        min-height: fit-content;
		opacity: 1;
	}
    @media (max-width: 767px) {
		.accordion_active .accordion_content {
            min-height: fit-content;
            height: 100%;
			padding-bottom: 320px;
		    opacity: 1;
		}
    } */
</style>


<!-- <div class="flex flex-col md:flex-row md:gap-4">
	<div class="md:w-1/2">
		{#each items as item, index}
			{@const isActive = activeIndex === index}
			<div
				class={clsx('accordion bg-black mt-5 overflow-hidden', isActive && 'active')}
			>
				<button
					type="button"
					class="accordion-intro p-5 cursor-pointer w-full text-left focus:outline-none"
					aria-expanded={isActive}
					aria-controls={`accordion-content-${index}`}
					id={`accordion-header-${index}`}
					onclick={() => handleClick(index)}
				>
					<h4 class="text-white text-2xl font-medium leading-none m-0">
						{item.data.title[0].text}
					</h4>
				</button>
				<div
					id={`accordion-content-${index}`}
					role="region"
					aria-labelledby={`accordion-header-${index}`}
					class={clsx(
						'accordion-content text-white p-5 overflow-hidden will-change-[max-height] transition-[max-height,opacity] duration-250 ease-out opacity-0',
						isActive && 'pb-5 opacity-100'
					)}
					style="max-height: 0;"
				>
					<img
						src={item.data.image_mobile.url}
						alt={item.data.image_mobile.alt}
						class="accordion-image md:hidden w-full mb-5"
					/>
					<p class="text-gray-200 text-sm leading-none m-0">{item.data.content[0].text}</p>
				</div>
			</div>
		{/each}
	</div>

	<div class="hidden md:block md:w-1/2 relative">
		{#each items as item, index}
			<img
				src={item.data.image_desktop.url}
				alt={item.data.image_desktop.alt}
				class={clsx('absolute top-0 left-0 w-full h-full object-cover transition duration-300', activeIndex === index ? 'opacity-100' : 'opacity-0')}
			/>
		{/each}
	</div>
</div> -->