<script lang="ts">
    import { type Content} from '@prismicio/client';
	import EmailInput from './EmailInput.svelte';

    const { footer } = $props<{ navigation: Content.FooterDocument }>();
</script>


<div class="w-full grid grid-cols-1 bg-black/85 py-6">
    <div class="get-started py-8 px-4 md:px-0 text-balance">
        <div class="text-center font-display text-xs text-surface-100 dark:text-surface-400">
            <h2 class="h2 py-4 max-w-[20ch] md:max-w-fit mx-auto">See how fast policy reviews can be</h2>
            <p class="text-sm my-4 lg:mb-8 max-w-[80ch] text-balance mx-auto">Top brokerages use Policy Review Agent to win clients faster and clear renewals on time. Join them today.</p>
        </div>
        <div class="pt-2 px-6 md:px-0 place-self-center text-left">
            <EmailInput />
        </div>
        <hr class="max-w-7xl text-black/30 mx-auto mt-12" />
    </div>
    <div class="copyright pb-3 text-center text-xs text-surface-500">
        &copy; {new Date().getFullYear()} {footer.data.copyright}
    </div>
</div>