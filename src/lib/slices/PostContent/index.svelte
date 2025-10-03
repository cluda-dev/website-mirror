<script lang="ts">
	import { isFilled, type Content } from '@prismicio/client';
	import { PrismicImage, PrismicRichText, type SliceComponentProps } from '@prismicio/svelte';

	type Props = SliceComponentProps<Content.PostContentSlice> & {
		context: {
			publicationDate: string;
			originalPublicationDate: string;
		};
	};

	const { slice, context }: Props = $props();

	// Check if the publication date is the same as the original publication date
	const isUpdated = context.publicationDate !== context.originalPublicationDate;
	// Function to render publication info
	function publishedInfo(){
		return isUpdated ? `Published on: ${new Date(context.originalPublicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })} Updated on: ${new Date(context.publicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })} by:` : `Published on: ${new Date(context.publicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })} by:`;
	}

</script>

{#snippet postInfo()}
<div class="grid md:flex justify-start items-center content-center gap-4 mt-4 md:mt-2">
	<!-- Publication Date -->
	{#if context.publicationDate}
		<div>
			<div class="text-sm text-black/60 font-display max-w-[24ch]">
				<!-- Format date -->
				<!-- {publishedInfo()} -->
				{#if isUpdated}
					<p class="italic">Published on: {new Date(context.originalPublicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })} <br/> <span class="font-medium-it"> Updated on: {new Date(context.publicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })} by: </span></p>
				{:else}
					<p class="italic ">Published on: {new Date(context.originalPublicationDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
				{/if}
			</div>
		</div>
	{/if}

	<!-- Author Information -->
	{#each slice.primary.author as item }
		{#if isFilled.image(item.avatar)}
		<div class="author flex gap-3 w-32 content-center justify-start items-center md:py-4">
			<PrismicImage field={item.avatar} class="w-6 h-6 object-cover p-1 rounded-full bg-primary-500" />
			<div class="flex-1 font-display">{item.name}</div>
		</div>
		{/if}
	{/each}	
</div>
	
{/snippet}

{#snippet textContent(field: any)}
	<div class="content mt-8 mb-4 text-black/85 text-pretty tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:mb-6 prose-a:font-medium prose-a:hover:underline prose-a:text-primary-500 hover:prose-a:text-primary-400 prose-ul:font-display prose-ol:font-display prose-ul:text-left prose-ol:text-left prose-ul:ml-4 prose-ol:ml-4 prose-ul:my-4 prose-ol:my-4 prose-li:my-2 prose-ul:list-disc prose-ol:list-decimal prose-strong:font-medium prose-em:italic prose-blockquote:border-l-primary-600-400 prose-blockquote:bg-secondary-200/50 dark:prose-blockquote:bg-gray-800/50 prose-blockquote:text-primary-700-300 prose-blockquote:px-4 prose-blockquote:py-2 prose-blockquote:my-6 hover:prose-blockquote:bg-secondary-100/50 dark:hover:prose-blockquote:bg-gray-900/50 prose-img:rounded-xl prose-img:w-full">
		<PrismicRichText {field}/>				
	</div>
{/snippet}

{#snippet quoteContent(field: any)}
	<div class="content mt-8 mb-4 px-6 text-black/85 text-pretty tracking-wide prose-headings:font-display-it prose-h1:h2 prose-h1:mb-4 prose-h1:text-primary-300 prose-h1:font-medium prose-h1:tracking-wider prose-h1:text-pretty prose-h2:text-2xl prose-h3:text-xl prose-h3:text-gray-900-100 prose-h4:text-lg prose-h5:font-medium prose-p:font-display prose-p:mb-6 prose-strong:font-medium prose-em:italic">
		<div class="before:font-display before:italic before:content-['“'] before:absolute before:left-1 before:top-0 before:text-7xl before:text-primary-500 before:-z-30">
			<PrismicRichText {field}/>				
		</div>
	</div>
{/snippet}

{#if slice.variation === 'specialPost'}
	<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
		<div class="w-full max-w-4xl mx-auto">
				<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
			
				<div class="px-8 py-2 bg-white/50 dark:bg-secondary-800/20">
					<div class="h2 pt-8 font-display font-semibold text-black text-balance">{slice.primary.title}</div>
					{@render postInfo()}

					{@render textContent(slice.primary.content)}
				</div>
			</div>
	</section>

{:else if slice.variation === 'successCase'}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-4xl mx-auto ">

			<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
		
			<div class="px-8 py-2 mb-12 bg-white/50 dark:bg-secondary-800/20">

				<div class="h2 pt-8 font-display font-semibold text-black text-balance">{slice.primary.title}</div>

				{@render postInfo()}

				<div class="quote w-full h-fit relative my-4">
					{#if isFilled.richText(slice.primary.quote)}					
						<!-- Render content as HTML -->
						<blockquote class="relative self-start font-medium-it text-2xl text-pretty leading-8 line-clamp-12 text-surface-900">
							<div>
								<!-- <PrismicRichText field={slice.primary.quote}/> -->
								{@render quoteContent(slice.primary.quote)}
							</div>
						</blockquote>
					{/if}
				</div>

				{@render textContent(slice.primary.content)}

			</div>
		</div>
</section>
{:else}
<section data-slice-type={slice.slice_type} data-slice-variation={slice.variation}>
	<div class="w-full max-w-4xl mx-auto">
			<PrismicImage field={slice.primary.featured_image} class="w-full object-cover h-fit lg:h-[35dvh] lg:object-center mt-30 md:rounded-t-xl" />
		
			<div class="px-8 py-2 mb-12 bg-white/50 dark:bg-secondary-800/20">
				<div class="h2 pt-8 font-display font-semibold text-black text-balance">{slice.primary.title}</div>
				{@render postInfo()}

				{@render textContent(slice.primary.content)}

			</div>
		</div>
</section>
{/if}
