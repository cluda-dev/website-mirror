<script lang="ts">
    import { type Content} from '@prismicio/client';

    const { footer } = $props<{ navigation: Content.FooterDocument }>();
</script>


<div class="w-full bg-black py-6 text-center font-display text-xs text-surface-100 dark:text-surface-400">
    <div class="copyright">
        &copy; {new Date().getFullYear()} {footer.data.copyright}
    </div>
</div>