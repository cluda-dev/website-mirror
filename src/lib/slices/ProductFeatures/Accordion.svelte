<script lang="ts">
    import { ArrowDown, ArrowUp } from "@lucide/svelte";
    import { isFilled } from "@prismicio/client";
    import { PrismicImage, PrismicRichText } from "@prismicio/svelte";
    import { AccordionItem, Accordion } from "flowbite-svelte";

    let { data } = $props();

    // Reactive state for the preview image
    let activeImage = $state(data.primary.featured_image);

    // Handle change of accordion
    function setImage(img: any) {
        activeImage = img;
    }
</script>

<div class="wrapper w-full max-w-7xl mx-auto">
    <div class="grid grid-cols-2 gap-6 justify-center items-center content-center px-8 py-6">
        <div class="hidden md:block w-full h-fit px-12 pb-12 text-center place-self-center">
            {#if activeImage?.url}
                <img src={activeImage.url} alt={activeImage.alt || ""} class="aspect-square rounded-xl object-cover" />
            {/if}
        </div>

        <div class="col-span-2 md:col-span-1">
            <Accordion flush>
                <AccordionItem
                    open
                    classes={{ button: "border-0", content: "border-0 pt-0" }}
                    ontoggle={() => setImage({
                            url: "https://sudip-bhowmick.github.io/images/img/01.jpg",
                            alt: "oi"
                        })} >
                    {#snippet header()}
                        {#if isFilled.richText(data.primary.title)}
                            <div class="h3 text-surface-50 group:border-b-0">
                                <PrismicRichText field={data.primary.title} />
                            </div>
                        {/if}
                    {/snippet}
                    {#snippet arrowup()}
                        <ArrowUp class="text-surface-50" />
                    {/snippet}
                    {#snippet arrowdown()}
                        <ArrowDown class="text-surface-50" />
                    {/snippet}
                    {#if isFilled.richText(data.primary.description)}
                        <div
                            class="my-4 lg:mb-8 pb-6 max-w-[80ch] text-sm text-surface-100/85 text-balance mx-auto group:border-b-0"
                        >
                            <PrismicRichText field={data.primary.description} />
                        </div>
                    {/if}
                    <div class="md:hidden">
                        <PrismicImage field={data.primary.featured_image} class="aspect-square rounded-xl object-cover" />
                    </div>
                </AccordionItem>

                <AccordionItem    
                    ontoggle={() =>
                        setImage({
                            url: "https://sudip-bhowmick.github.io/images/img/01.jpg",
                            alt: "oi"
                        })}
                    classes={{ button: "border-0", content: "border-0 pt-0" }}
                >
                    {#snippet header()}
                        <div class="h3 text-surface-50">Another Option</div>
                    {/snippet}
                    {#snippet arrowup()}
                        <ArrowUp class="text-surface-50" />
                    {/snippet}
                    {#snippet arrowdown()}
                        <ArrowDown class="text-surface-50" />
                    {/snippet}
                    {#if isFilled.richText(data.primary.description)}
                        <div class="my-4 lg:mb-8 max-w-[80ch] text-sm text-surface-100/85 text-balance mx-auto">
                            <PrismicRichText field={data.primary.description} />
                        </div>
                    {/if}
                    <div class="md:hidden">
                        <img
                            src="https://sudip-bhowmick.github.io/images/img/01.jpg"
                            alt="oi"
                            class="aspect-square rounded-xl object-cover"
                        />
                    </div>
                </AccordionItem>
            </Accordion>
        </div>
    </div>
</div>