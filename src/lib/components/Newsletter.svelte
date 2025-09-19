<script lang="ts">
    import { Button, Label, Input, Checkbox, A } from "flowbite-svelte";
    import { toaster } from '../../toaster-svelte';

    let emailIn = $state("");
    let name = $state("");
    let lastname = $state("");
    let formSubmitted = $state(false);

    // https://docs.google.com/forms/d/e/1FAIpQLScC1D_Mn4--mkUWbAjuzuPwlXTdQaAIz0XBNJ5yO6blgXnibg/viewform?usp=pp_url&entry.408595643=Henrique&entry.831789633=Sarhan&entry.1144280977=henrique@hsarhan.com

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
            // name = '';
            lastname = '';
            emailIn = '';
            formSubmitted = true;
        }
    }

</script>

<div class="place-self-center">
    {#if formSubmitted}
        <!-- Success -->
         <div class="space-y-2 pb-2">
            <h6 class="text-center text-lg normal-case text-pretty mt-5 mb-5 max-w-[42ch] mx-auto h-fit text-surface-600 dark:text-surface-400"><span class="font-medium">Thanks for singin up {name}!</span><br/>We will be in touch soon.</h6>
        </div>
    {:else}

    <form class="text-left pt-6 px-6" onsubmit={handleSubmit} action={prefilledLink} method="POST" target="_blank">
        <div class="max-w-md mx-auto mb-6 grid gap-6 md:grid-cols-2">
            <div>
                <Label for="first_name" class="mb-2 text-surface-600">First name</Label>
                <Input size="sm"  type="text" id="first_name" placeholder="Enter your Name" bind:value="{name}"  required />
            </div>
            <div>
                <Label for="last_name" class="mb-2 text-surface-600">Last name</Label>
                <Input size="sm" type="text" id="last_name" placeholder="Enter your Last Name" bind:value="{lastname}" required />
            </div>
        </div>
        <div class="max-w-md mx-auto mb-6 grid gap-6">
            <div class="mb-0 text-surface-600">
                <Label for="email" class="mb-2 text-surface-600">Email address</Label>
                <Input size="sm" type="email" id="email" placeholder="Enter your Work email" bind:value={emailIn} required />
            </div>

            <Checkbox classes={{ div: "mb-1 gap-1 rtl:space-x-reverse text-surface-50" }} required>
                I agree with the <A href="/" class="text-primary-400 hover:text-primary-300 hover:underline">terms and conditions</A>.
            </Checkbox>

            <Button type="submit" id="submit" class="px-7 py-1 flex justify-center content-center items-center gap-1 min-w-fit max-w-0.5 bg-primary-600 hover:bg-primary-500 text-surface-500 text-md rounded-full mx-auto">Submit</Button>
        </div>
    </form>

    {/if}
</div>