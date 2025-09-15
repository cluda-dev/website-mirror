<script>
	import { PrismicPreview } from '@prismicio/svelte/kit';
	import { page } from '$app/state';
	import { repositoryName } from '$lib/prismicio';

	import "../app.css";
	import NavBar from '$lib/components/NavBar.svelte';
	import Footer from '$lib/components/Footer.svelte';

	import { Toaster } from '@skeletonlabs/skeleton-svelte';
  	import { toaster } from '../toaster-svelte';

	let { children, data } = $props();
</script>

<svelte:head>
	<title>{page.data.title}</title>
	{#if page.data.meta_description}
		<meta name="description" content={page.data.meta_description} />
	{/if}
	{#if page.data.meta_title}
		<meta name="og:title" content={page.data.meta_title} />
	{/if}
	{#if page.data.meta_image}
		<meta name="og:image" content={page.data.meta_image} />
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

{#key data.url }
	<Toaster {toaster}></Toaster>
	<NavBar navigation={data.navigation} />
	<main>
		{@render children()}
	</main>
	<Footer footer={data.footer} />
{/key}
<PrismicPreview {repositoryName} />
