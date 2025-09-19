<script lang="ts">
	import Logo from "$lib/components/Logo.svelte";
    import { Drawer, Button, Label, Input, Select } from "flowbite-svelte";
    import { toaster } from '../../toaster-svelte';

    let open = $state(false);
    let emailIn = $state('');
    let name = $state("");
    let lastname = $state("");
    let formSubmitted = $state(false);


    let prefilledLink = $derived(
        `https://docs.google.com/forms/d/e/1FAIpQLScC1D_Mn4--mkUWbAjuzuPwlXTdQaAIz0XBNJ5yO6blgXnibg/formResponse?usp=pp_url&entry.408595643=${name}&entry.831789633=${lastname}&entry.1144280977=${emailIn}&submit=Submit`
    );

    function handleSubmit(event: Event) {
        event.preventDefault(); // Explicitly prevent default behavior
        formSubmitted = false; // Reset form submission state

        // Handle form data here
        if (!name || !lastname || !emailIn) {
            toaster.create({
                type: 'error',
                duration: 5000,
                title: 'Error',
                description: 'Please fill in all fields before submitting this form.'
            });
            return;
        } else if (!emailIn.includes('@')) {
            toaster.create({
                type: 'error',
                duration: 5000,
                title: 'Error',
                description: 'Please enter a valid email address.'
            });
            return;
        } else if (emailIn.length < 5) {
            toaster.create({
                type: 'error',
                duration: 5000,
                title: 'Error',
                description: 'Email must be at least 5 characters long.'
            });
            return;
        }else if (name.length < 2 || lastname.length < 2) {
            toaster.create({
                type: 'error',
                duration: 5000,
                title: 'Error',
                description: 'Name and Last Name must be at least 2 characters long.'
            });
            return;
        } else {
            // If all validations pass, open the prefilled link in a new tab
            fetch(prefilledLink)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                return response.json();
            })
            .then(responseData => {
                console.log('Success:', responseData);
            })
            .catch(error => {
                console.error('Error:', error);
            });

            toaster.create({
                type: 'success',
                duration: 5000,
                title: `Cheers ${name}!`,
                description: 'We will be in touch soon.'
            });
            
            // Clear the form fields
            name = '';
            lastname = '';
            emailIn = '';
            formSubmitted = true;
        }
    }

</script>

<div class="px-6 md:px-0 place-self-center">
    <form class="space-y-6 text-gray-500">

        <div class="mt-4 input-group grid-cols-[auto_1fr_auto] rounded-full">
            <input class="ig-input px-4 bg-white text-sm text-gray-600 placeholder:text-gray-400 focus:rounded-l-full" type="text" placeholder="Your work email..." bind:value={emailIn} />
            
            <button onclick={() => (open = true)} class="ig-btn px-7 text-md font-medium btn-md bg-primary-500 text-surface-100 dark:bg-secondary-700 hover:bg-primary-600 hover:text-surface-300 transition-colors duration-300">Get Started</button>
        </div>
    </form>
</div>

<Drawer bind:open aria-labelledby="drawer-label" placement='right' class="bg-black border-0">
    <h5 id="drawer-label" class="mb-2 inline-flex items-center text-base font-display text-surface-500 dark:text-surface-400 -my-6">
        <span class="scale-50 -mx-8"> <Logo color={'fill-primary-500 hover:fill-primary-600 transition-colors duration-200'} /></span>Sign Up for Cluda News
    </h5>

    <!-- <p class="mb-2 text-left text-md text-surface-500 dark:text-surface-400 font-medium">
        Book a demo with our team and <a href="/" class="text-primary-400 dark:text-primary-500 underline hover:no-underline">access all the features</a> of Cluda.ai 
    </p> -->

   

    {#if formSubmitted}
        <!-- Success -->
         <div class="space-y-2 pb-2">
            <h6 class="text-left text-lg normal-case text-pretty mt-3 mb-5 max-w-[42ch] mx-auto h-fit text-surface-600 dark:text-surface-400"><span class="font-medium">Cheers {name}!</span><br/>We will be in touch soon.</h6>
        </div>
    {:else}

    <form class="space-y-6 text-gray-500 text-left" onsubmit={handleSubmit} action={prefilledLink} method="POST" target="_blank">
        <Label class="text-surface-50">
            <span class="font-medium">Work Email</span>
            <Input name="email" class="mt-2 placeholder:text-gray-400" required placeholder="your@email.com" bind:value={emailIn} />
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">First Name</span>
            <Input name="fisrt_name" class="mt-2 placeholder:text-gray-400" required placeholder="First Name" bind:value="{name}" />
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">Last Name</span>
            <Input name="last_name" class="mt-2 placeholder:text-gray-400" required placeholder="Last Name" bind:value="{lastname}" />
        </Label>
        <Button type="submit" id="submit" class="w-full mt-2 bg-primary-400 hover:bg-primary-600">Submit</Button>
    </form>
    {/if}
</Drawer>