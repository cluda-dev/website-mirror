<script lang="ts">
	import { PrismicLink } from "@prismicio/svelte";
    import Logo from "$lib/components/Logo.svelte";
    import { Drawer, Button, Label, Input } from "flowbite-svelte";
    import {employees, crm} from '$lib/data'

    let {data} = $props();

   let open = $state(false);
    let formSubmitted = $state(false);
    interface ResultSuccess {
        success: true;
        message: string;
        brokerId: string;
        companyId: string;
        username: string;
    }

    interface ResultError {
        success: false;
        message: string;
    }

    type Result = ResultSuccess | ResultError | null;

    let formData = $state({
        email: '',
        fname: '',
        lname: '',
        company_name: '',
        employeeList: employees,
        crmList: crm,
        heard_about: ''
    });

    let loading = $state(false);
    let result = $state<Result>(null);

    async function handleSubmit(event: Event) {
        event.preventDefault();
        loading = true;
        result = null;

        try {
        const response = await fetch('https://authservice.simpliautomation.com/register-broker/', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        });

        const data = await response.json();

        if (response.ok) {
            result = {
            success: true,
            message: data.message,
            brokerId: data.broker_id,
            companyId: data.company_id,
            username: data.username
            };
            
            formData = {
            email: '',
            fname: '',
            lname: '',
            company_name: '',
            employeeList: employees,
            crmList: crm,
            heard_about: ''
            };
        } else {
            result = {
            success: false,
            message: data.detail || 'Registration failed. Please try again.'
            };
        }
        } catch (error) {
        console.error('Registration error:', error);
        result = {
            success: false,
            message: 'Registration failed. Please try again.'
        };
        } finally {
        loading = false;
        }
    }
    
</script>
<!-- <button class="mx-4 my-4 md:m-0 py-2 px-4 font-medium text-surface-100 border-1 rounded-lg uppercase hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
    <PrismicLink field={data} />
</button> -->

<button onclick={() => (open = true)} class="mx-4 my-4 md:m-0 py-2 px-4 font-medium text-surface-100 border-1 rounded-lg uppercase hover:bg-primary-500 hover:text-white hover:border-primary-500 transition-all duration-200">
    Get Started
</button>

<Drawer bind:open aria-labelledby="drawer-label" placement='right' class="bg-black border-0 normal-case">
    <h5 id="drawer-label" class="mb-2 inline-flex items-center text-base font-display text-surface-500 dark:text-surface-400 -my-6">
        <span class="scale-50 -mx-8"> <Logo /></span>Get Started with Cluda
    </h5>

    <p class="text-left text-lg text-surface-500 dark:text-surface-400 font-medium">
       Broker Registration
    </p>
    <p class="mb-4 text-primary-400 dark:text-primary-500 italic">- Get lifetime membership!</p>
    <p class="mb-6 text-sm text-surface-500 dark:text-surface-400 font-display tracking-wider">Unlimited access to insurance-trained <em>multi-agent</em> AI delivers clause-level accuracy with <strong>zero hallucinations</strong>.</p>

   

    {#if formSubmitted}
        <!-- Success -->
         <div class="space-y-2 pb-2">
            <h6 class="text-left text-lg normal-case text-pretty mt-3 mb-5 max-w-[42ch] mx-auto h-fit text-surface-600 dark:text-surface-400"><span class="font-medium">Cheers {formData.fname}!</span><br/>We will be in touch soon.</h6>
        </div>
    {:else}

    {#if result}
        <div class="mb-4 p-4 rounded-md {result.success ? 'bg-green-50 border border-green-200 text-green-800' : 'bg-red-50 border border-red-200 text-red-800'}">
          <div class="flex">
            <div class="flex-shrink-0">
              {#if result.success}
                <svg class="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
              {:else}
                <svg class="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                </svg>
              {/if}
            </div>
            <div class="ml-3">
              <p class="text-sm font-medium">{result.message}</p>
              {#if result.success}
                <div class="mt-2 text-xs">
                  <p>Broker ID: {result.brokerId}</p>
                  <p>Company ID: {result.companyId}</p>
                  <p>Username: {result.username}</p>
                </div>
              {/if}
            </div>
          </div>
        </div>
    {/if}


    <form class="space-y-6 text-gray-500 tracking-wide" onsubmit={handleSubmit}>
        <Label class="text-surface-50">
            <span class="font-medium">Work Email</span>
            <Input name="email" class="mt-2 placeholder:text-gray-400" required placeholder="Personal emails (gmail, yahoo) not allowed" bind:value={formData.email} />
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">First Name</span>
            <Input name="fisrt_name" class="mt-2 placeholder:text-gray-400" required placeholder="Enter your First Name" bind:value="{formData.fname}" />
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">Last Name</span>
            <Input name="last_name" class="mt-2 placeholder:text-gray-400" required placeholder="Enter your Last Name" bind:value="{formData.lname}" />
        </Label>
        <Label class="text-surface-50">
            <span class="font-medium">Company</span>
            <Input name="company_name" class="mt-2 placeholder:text-gray-400" required placeholder="Enter your Company Name" bind:value="{formData.company_name}" />
        </Label>
        
        <Button disabled={loading} type="submit" id="submit" class="w-full my-2 bg-primary-400 hover:bg-primary-600">
            {#if loading}
              Registering...
            {:else}
              Register Broker (Lifetime Access)
            {/if}
        </Button>
    </form>
    {/if}
</Drawer>