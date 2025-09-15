<script lang="ts">
    import {isFilled, type Content, type ImageField, type KeyTextField} from '@prismicio/client';
	import { PrismicImage, PrismicLink, PrismicRichText } from '@prismicio/svelte';

    type PageProps = { items: Content.BlogPostDocument[] | Content.ProjectsDocument[] };
    let { items } = $props();
    
</script>

<div class="grid md:grid-cols-2 gap-4 lg:gap-6 lg:grid-cols-3 py-6">
    {#each items as post, index (post.id + index)}
       
            <div class="py-1">
                <PrismicLink document={post}>
                    <div class="group bg-surface-50 rounded-xl">
                        <header class="w-fit col-span-1">
                        {#if 'thumbnail' in post.data && post.data.thumbnail}
                            <PrismicImage field={post.data.thumbnail} class="w-full h-full object-cover aspect-video grayscale-50 md:grayscale group-hover:grayscale-0 rounded-t-xl transition-all duration-500" />
                        {/if}
                        </header>
            
                        <article class="col-span-2 space-y-4 p-4 text-left">

                            <div class="h3 md:h4 leading-6 md:leading-7 line-clamp-4 pb-1 font-display font-normal dark:text-primary-100 text-balance group-hover:text-primary-900-100">
                                {('title' in post.data && post.data.title)
                                    || ('name' in post.data && post.data.name)
                                    || ''}
                            </div>

                        </article>
            
                        <footer class="flex items-center justify-between gap-4 px-4 py-2 md:p-4 text-surface-600 dark:text-secondary-400 group-hover:text-secondary-600 group-hover:dark:text-secondary-200">
                            {#if 'view_more_text' in post.data}
                                <small class="text-primary-500">{post.data.view_more_text}</small>
                            {/if}
                        </footer>
                    </div>
                </PrismicLink>
            </div>       

    {/each}
</div>