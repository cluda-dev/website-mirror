<script lang="ts">
    import { isFilled, type Content} from '@prismicio/client';
	import ApiInput from './ApiInput.svelte';
	import { PrismicLink, PrismicRichText } from '@prismicio/svelte';
	import { BotMessageSquare, Linkedin, Youtube } from '@lucide/svelte';
	import LogoFull from './LogoFull.svelte';
	import { A, Button, Checkbox, Input, Label } from 'flowbite-svelte';
	import Newsletter from './Newsletter.svelte';
	import SignUp from './SignUp.svelte';

    const { footer } = $props<{ navigation: Content.FooterDocument }>();
</script>

<!-- Sign Up -->
<!-- FORM 1 - ON SCREEN -->
<!-- <div class="w-full grid grid-cols-1 bg-black/90 py-6">
    <div class="newsletter py-8 px-4 md:px-0 text-balance">
        <div class="text-center font-display text-surface-100 dark:text-surface-400">
            <div class="h2 mb-4">
               <strong>Sign Up</strong> for Cluda news
            </div>
            <Newsletter />
        </div>
    </div>
</div> -->

<!-- FORM 2 - DRAWER -->
<!-- <div class="w-full grid grid-cols-1 bg-black/90 py-6">
    <div class="newsletter py-8 px-4 md:px-0 text-balance">
        <div class="grid content-center items-center justify-center text-center font-display text-surface-100 dark:text-surface-400">
            <div class="h2 mb-4">
               <strong>Sign Up</strong> for Cluda news
            </div>
            <SignUp />
        </div>
    </div>
</div> -->

<!-- Get Started -->
<div class="w-full grid grid-cols-1 bg-black/85 py-6">
    <div class="get-started py-8 px-4 md:px-0 text-balance">
        <div class="text-center font-display text-xs text-surface-100 dark:text-surface-400">
            <div class="w-full flex justify-center">
                <a href="/" aria-label="Home">
                    <LogoFull color={'fill-primary-500'} size={'w-42 lg:w-48'} />
                </a>
            </div>
            <h2 class="h2 py-4 max-w-[20ch] md:max-w-fit mx-auto">{footer.data.title}</h2>
            <div class="text-sm my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">
                <PrismicRichText field={footer.data.subtitle} />
            </div>
        </div>
        <div class="pt-2 px-6 md:px-0 place-self-center text-left">
             {#if isFilled.link(footer.data.cta)}
				<div class="flex justify-center content-center items-center gap-1 min-w-fit max-w-0.5 bg-primary-600 lg:bg-black hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">
					<PrismicLink field={footer.data.cta} class="flex justify-center px-7 py-1" />
				</div>
            {:else}
                <ApiInput />
			{/if}
        </div>
    </div>
</div>

<!-- HR -->
<div class="w-full grid grid-cols-1 bg-black/85 pb-8">
    <div class="pt-8 px-4 md:px-0 text-balance">
        <hr class="max-w-7xl text-black/30 mx-auto" />
    </div>
</div>

<!-- Copyright -->
<div class="w-full grid grid-cols-1 bg-black/85 pb-6">
    <div class="w-full max-w-7xl flex gap-2 justify-between px-8 pb-3 mx-auto text-xs text-surface-500">
        <div class="copyright content-center">
            &copy; {new Date().getFullYear()} {footer.data.copyright}
        </div>
        <div class="social flex gap-4 content-center">
            {#each footer.data.social_media as item}         
                <PrismicLink field={item.social_link}>
                    {#if item.icon === 'Linkedin' }
                        <svg class="w-6 h-6 cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z" clip-rule="evenodd"/>
                            <path d="M7.2 8.809H4V19.5h3.2V8.809Z"/>
                        </svg>

                        <!-- <Linkedin class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="Linkedin" /> -->
                    {:else if item.icon === 'Youtube' }
                        <svg class="w-6 h-6 cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path fill-rule="evenodd" d="M21.7 8.037a4.26 4.26 0 0 0-.789-1.964 2.84 2.84 0 0 0-1.984-.839c-2.767-.2-6.926-.2-6.926-.2s-4.157 0-6.928.2a2.836 2.836 0 0 0-1.983.839 4.225 4.225 0 0 0-.79 1.965 30.146 30.146 0 0 0-.2 3.206v1.5a30.12 30.12 0 0 0 .2 3.206c.094.712.364 1.39.784 1.972.604.536 1.38.837 2.187.848 1.583.151 6.731.2 6.731.2s4.161 0 6.928-.2a2.844 2.844 0 0 0 1.985-.84 4.27 4.27 0 0 0 .787-1.965 30.12 30.12 0 0 0 .2-3.206v-1.516a30.672 30.672 0 0 0-.202-3.206Zm-11.692 6.554v-5.62l5.4 2.819-5.4 2.801Z" clip-rule="evenodd"/>
                        </svg>

                        <!-- <Youtube class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="Youtube" /> -->
                    {:else}
                        <svg class="w-6 h-6 cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18.942 5.556a16.3 16.3 0 0 0-4.126-1.3 12.04 12.04 0 0 0-.529 1.1 15.175 15.175 0 0 0-4.573 0 11.586 11.586 0 0 0-.535-1.1 16.274 16.274 0 0 0-4.129 1.3 17.392 17.392 0 0 0-2.868 11.662 15.785 15.785 0 0 0 4.963 2.521c.41-.564.773-1.16 1.084-1.785a10.638 10.638 0 0 1-1.706-.83c.143-.106.283-.217.418-.331a11.664 11.664 0 0 0 10.118 0c.137.114.277.225.418.331-.544.328-1.116.606-1.71.832a12.58 12.58 0 0 0 1.084 1.785 16.46 16.46 0 0 0 5.064-2.595 17.286 17.286 0 0 0-2.973-11.59ZM8.678 14.813a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.918 1.918 0 0 1 1.8 2.047 1.929 1.929 0 0 1-1.8 2.045Zm6.644 0a1.94 1.94 0 0 1-1.8-2.045 1.93 1.93 0 0 1 1.8-2.047 1.919 1.919 0 0 1 1.8 2.047 1.93 1.93 0 0 1-1.8 2.045Z"/>
                        </svg>

                        <!-- <BotMessageSquare class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="SocialBot" /> -->
                    {/if}
                </PrismicLink>
            {/each}
        </div>
    </div>
</div>