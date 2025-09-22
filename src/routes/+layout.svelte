<script>
    import { PrismicPreview } from '@prismicio/svelte/kit';
    import { page } from '$app/stores';
    import { repositoryName } from '$lib/prismicio';

    import "../app.css";
    import NavBar from '$lib/components/NavBar.svelte';
    import Footer from '$lib/components/Footer.svelte';

    import { Toaster } from '@skeletonlabs/skeleton-svelte';
    import { toaster } from '../toaster-svelte';
	// import CookieConsent from '$lib/components/CookieConsent.svelte';

    let { children, data } = $props();

    // Use $derived to create a reactive value that depends on another value ($page.url.pathname)
    let isGetStartedPage = $derived($page.url.pathname.includes('/get-started'));

    // onMount(() => {
    //     // Any setup code can go here if needed in the future
    //     toaster.create({
    //         type: 'success',
    //         duration: 10000,
    //         title: 'Welcome!',
    //         description: 'You must Accept Cokies Content.'
    //     });
    // });
</script>

<svelte:head>
    <title>{$page.data.title}</title>
    {#if $page.data.meta_description}
        <meta name="description" content={$page.data.meta_description} />
    {/if}
    {#if $page.data.meta_title}
        <meta name="og:title" content={$page.data.meta_title} />
    {/if}
    {#if $page.data.meta_image}
        <meta name="og:image" content={$page.data.meta_image} />
        <meta name="twitter:card" content="summary_large_image" />
    {/if}
</svelte:head>

<!-- GPDR -->
<!-- <CookieConsent /> -->

{#key data.url}
    <Toaster {toaster}></Toaster>
    {#if !isGetStartedPage}
        <NavBar navigation={data.navigation} />
    {/if}
    <main>
        {@render children()}
    </main>
    {#if !isGetStartedPage}
        <Footer footer={data.footer} />
    {/if}
{/key}
<PrismicPreview {repositoryName} />