<script>
	import { PrismicLink } from "@prismicio/svelte";

  let {data} = $props();
  
</script>
<button class="m-4 md:m-0 text-center font-medium text-surface-100 border-1 rounded-lg uppercase hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
    <PrismicLink field={data} class="flex justify-center py-2 px-4" />
</button>
