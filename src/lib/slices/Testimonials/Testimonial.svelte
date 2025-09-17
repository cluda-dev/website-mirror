<script lang="ts">
    import { PrismicImage, PrismicRichText} from "@prismicio/svelte";
    let {item} = $props();
</script>


<div class="font-display text-surface-50 h-full mb-12 lg:mb-0">
    <div class="grid max-w-screen-xl h-full px-4 py-6 mx-auto text-left lg:pb-16 lg:px-6">
        <figure class="grid grid-rows-2 max-w-md min-h-[16em] mx-auto items-center justify-center self-center content-start bg-black/85 py-6 px-4 rounded-sm">
            <blockquote class="self-start font-medium-it text-md/snug lg:text-sm text-pretty leading-5 line-clamp-6 px-4 text-surface-300">
                <PrismicRichText field={item.quote} />
            </blockquote>
            <figcaption class="flex items-center justify-start place-content-end mt-6 space-x-3 scale-85">
                <PrismicImage field={item.avatar} class="w-8 h-8 -ml-2 rounded-full dark:border" />
                <div class="flex items-center divide-x-1 divide-gray-500 dark:divide-gray-200">
                    <div class="pr-2 text-sm font-medium text-gray-900-100">{item.name}</div>
                    <div class="pl-2 text-xs font-light text-gray-200">{item.position} at {item.company}</div>
                </div>
            </figcaption>
        </figure>
    </div>
</div>