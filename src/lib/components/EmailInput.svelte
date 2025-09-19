<script lang="ts">
	import Logo from "$lib/components/Logo.svelte";
    import { Drawer, Button, Label, Input, Select } from "flowbite-svelte";
    import { toaster } from '../../toaster-svelte';
    import {employees, crm} from '$lib/data'

    let open = $state(false);
    let emailIn = $state('');
    let name = $state("");
    let lastname = $state("");
    let employeesList = employees;
    let crmList = crm;
    let heard_about = $state("");
    let formSubmitted = $state(false);


    let prefilledLink = $derived(
        `https://docs.google.com/forms/d/e/1FAIpQLSe9S8ZhVH_B4UGVIFaT2b6ZdCrXO4PKic8rLNZLCEIZ5c4krA/formResponse?usp=pp_url&entry.889198674=${emailIn}&entry.1834746790=${name}&entry.1696833622=${lastname}&entry.395752770=${employeesList}&entry.868263758=${crmList}&entry.335722953=${heard_about}&submit=Submit`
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

<!-- Options Snippet -->
{#snippet option(list: { [s: string]: any } | ArrayLike<any>)}
    {#each Object.entries(list) as [key, value] (key)}
    <option value={value}>
        {value}
    </option>
    {/each}
{/snippet}

<div class="px-6 md:px-0 place-self-end">
    <form class="space-y-6 text-gray-500">

        <div class="mt-4 input-group grid-cols-[auto_1fr_auto] rounded-full">
            <input class="ig-input bg-white text-sm text-gray-600 placeholder:text-gray-400 focus:rounded-l-full" type="text" placeholder="Your email..." bind:value={emailIn} />
            
            <button onclick={() => (open = true)} class="ig-btn text-sm font-medium btn-md bg-black text-surface-100 dark:bg-secondary-700 hover:bg-primary-600 hover:text-surface-300 dark:hover:text-secondary-100 dark:text-surface-100 dark:hover:bg-secondary-400">Get Started</button>
        </div>
    </form>
</div>

<Drawer bind:open aria-labelledby="drawer-label" placement='right' class="bg-black border-0">
    <h5 id="drawer-label" class="mb-2 inline-flex items-center text-base font-display text-surface-500 dark:text-surface-400 -my-6">
        <span class="scale-50 -mx-8"> <Logo color={'fill-primary-500 hover:fill-primary-600 transition-colors duration-200'} /></span>Get Started with Cluda
    </h5>

    <p class="mb-2 text-left text-md text-surface-500 dark:text-surface-400 font-medium">
        Book a demo with our team and <a href="/" class="text-primary-400 dark:text-primary-500 underline hover:no-underline">access all the features</a> of Cluda.ai 
    </p>
    <p class="mb-6 text-sm text-surface-500 dark:text-surface-400 font-display tracking-wider">Unlimited access to insurance-trained <em>multi-agent</em> AI delivers clause-level accuracy with <strong>zero hallucinations</strong>.</p>

   

    {#if formSubmitted}
        <!-- Success -->
         <div class="space-y-2 pb-2">
            <h6 class="text-left text-lg normal-case text-pretty mt-3 mb-5 max-w-[42ch] mx-auto h-fit text-surface-600 dark:text-surface-400"><span class="font-medium">Cheers {name}!</span><br/>We will be in touch soon.</h6>
        </div>
    {:else}

    <form class="space-y-6 text-gray-500" onsubmit={handleSubmit} action={prefilledLink} method="POST" target="_blank">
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
        <Label class="text-surface-50">
            <span class="font-medium">How many empolyees does your company have?</span>
            <!-- <Input name="employees" class="mt-2" required bind:value="{employees}" /> -->
             <Select
                id="employees"
                name="employees"
                aria-label="employees"
                class="mt-2 text-gray-600 placeholder:text-gray-400"
                bind:value={employeesList}
                
            >
                <optgroup>
                    {@render option(employeesList)}
                </optgroup>
            </Select>
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">What CRM does your company use?</span>
            <!-- <Input name="crm" class="mt-2" required bind:value="{crmList}" /> -->
             <Select
                id="crm"
                name="crm"
                aria-label="crm"
                class="mt-2 placeholder:text-gray-400"
                bind:value={crmList}
                
            >
                <optgroup>
                    {@render option(crmList)}
                </optgroup>
            </Select>
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">How did you hear about us?</span>
            <Input name="heard_about" class="mt-2" required bind:value="{heard_about}" />
        </Label>
        <Button type="submit" id="submit" class="w-full mt-2 bg-primary-400 hover:bg-primary-600">Submit</Button>
    </form>
    {/if}
</Drawer>