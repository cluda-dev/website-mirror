<script>
	import { PrismicPreview } from "@prismicio/svelte/kit";
    import { repositoryName } from '$lib/prismicio';
</script>


<!-- Error Page -->
<section class="mt-32 py-12">
    <h1 class="h1 text-center my-12 font-display font-semibold text-black"><strong>Oops!</strong> Something went wrong.</h1>
    <p class="text-center text-black/70 mb-16 max-w-xl mx-auto">We're sorry, but an unexpected error has occurred. Please try refreshing the page or go back to the <a href="/" class="text-primary-600 hover:underline">homepage</a>.</p>
</section>

<PrismicPreview {repositoryName} />