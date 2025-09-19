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
                        <Linkedin class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="Linkedin" />
                    {:else if item.icon === 'Youtube' }
                        <Youtube class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="Youtube" />
                    {:else}
                    <BotMessageSquare class="cursor-pointer hover:text-primary-500 transition-colors duration-200" aria-label="SocialBot" />
                    {/if}
                </PrismicLink>
            {/each}
        </div>
    </div>
</div>