<script>
	import { PrismicLink } from "@prismicio/svelte";

  let {data} = $props();
  
</script>
<button class="inline-flex px-6 py-1 min-w-fit bg-primary-600 hover:bg-primary-500 text-surface-50 hover:text-white text-md rounded-full mx-auto">
    <PrismicLink field={data} class="flex justify-center" />
</button>
