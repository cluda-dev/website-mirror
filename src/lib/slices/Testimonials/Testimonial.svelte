<script lang="ts">
    import { PrismicImage, PrismicRichText} from "@prismicio/svelte";
    let {item} = $props();
</script>


<div class="font-display text-surface-800 dark:text-surface-100 h-full mb-12 lg:mb-0">
    <div class="grid max-w-screen-xl h-full px-4 py-6 mx-auto text-left lg:pb-16 lg:px-6">
        <figure class="max-w-md mx-auto min-h-fit grid items-center justify-center self-center content-start bg-surface-300/90 dark:bg-secondary-800/50 py-6 px-4 rounded-sm">
            <blockquote class="font-medium-it text-md/snug lg:text-sm text-pretty leading-5 line-clamp-6 px-4 text-surface-900-100">
                <PrismicRichText field={item.quote} />
            </blockquote>
            <figcaption class="flex items-center justify-start mt-6 space-x-3 scale-85">
                <PrismicImage field={item.avatar} class="w-8 h-8 -ml-2 rounded-full dark:border" />
                <div class="flex items-center divide-x-1 divide-gray-500 dark:divide-secondary-700">
                <div class="pr-2 text-sm font-medium text-gray-900-100">{item.name}</div>
                <div class="pl-2 text-xs font-light text-gray-500 dark:text-secondary-400">{item.position} at {item.company}</div>
            </div>
            </figcaption>
        </figure>
    </div>
</div>