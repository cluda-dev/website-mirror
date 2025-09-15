<script lang="ts">
    import Logo from "$lib/components/Logo.svelte";
    import { Drawer, Button, Label, Input } from "flowbite-svelte";
    import {employees, crm} from '$lib/data'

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

<div class="px-6 md:px-0 place-self-end">
    <form class="space-y-6 text-gray-500">

        <div class="mt-4 input-group grid-cols-[auto_1fr_auto] rounded-full">
            <input class="ig-input bg-white text-sm text-gray-600 placeholder:text-gray-400 focus:rounded-l-full" type="text" placeholder="Your work email..." bind:value={formData.email} />
            
            <button onclick={() => (open = true)} class="ig-btn text-sm font-medium btn-md bg-black text-surface-100 dark:bg-secondary-700 hover:bg-primary-600 hover:text-surface-300 dark:hover:text-secondary-100 dark:text-surface-100 dark:hover:bg-secondary-400">Get Started</button>
        </div>
    </form>
</div>

<Drawer bind:open aria-labelledby="drawer-label" placement='right' class="bg-black border-0">
    <h5 id="drawer-label" class="mb-2 inline-flex items-center text-base font-display text-surface-500 dark:text-surface-400 -my-6">
        <span class="scale-50 -mx-8"> <Logo color={'fill-primary-500'} /></span>Get Started with Cluda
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

<!-- <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
  <div class="max-w-md w-full space-y-8">
    <div>
      <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
        Broker Registration
      </h2>
      <p class="mt-2 text-center text-sm text-gray-600">
        Only 4 fields required - Get lifetime membership!
      </p>
    </div>

    <div class="bg-white py-8 px-6 shadow rounded-lg sm:px-10">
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

      <form class="space-y-6" on:submit|preventDefault={handleSubmit}>
        <div>
          <label for="fname" class="block text-sm font-medium text-gray-700">
            First Name *
          </label>
          <input
            id="fname"
            name="fname"
            type="text"
            required
            bind:value={formData.fname}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Enter your first name"
          />
        </div>

        <div>
          <label for="lname" class="block text-sm font-medium text-gray-700">
            Last Name *
          </label>
          <input
            id="lname"
            name="lname"
            type="text"
            required
            bind:value={formData.lname}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Enter your last name"
          />
        </div>

        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">
            Business Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            bind:value={formData.email}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="john.doe@insurancecompany.com"
          />
          <p class="mt-1 text-xs text-gray-500">
            Personal emails (gmail, yahoo) not allowed
          </p>
        </div>

        <div>
          <label for="company_name" class="block text-sm font-medium text-gray-700">
            Company Name *
          </label>
          <input
            id="company_name"
            name="company_name"
            type="text"
            required
            bind:value={formData.company_name}
            class="mt-1 appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
            placeholder="Enter your company name"
          />
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {#if loading}
              Registering...
            {:else}
              Register Broker (Lifetime Access)
            {/if}
          </button>
        </div>
      </form>

      <div class="mt-6">
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">Security Features</span>
          </div>
        </div>
        <div class="mt-4 grid grid-cols-2 gap-2 text-xs text-gray-600">
          <div class="flex items-center">
            <svg class="h-3 w-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            Email validation
          </div>
          <div class="flex items-center">
            <svg class="h-3 w-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            Lifetime access
          </div>
          <div class="flex items-center">
            <svg class="h-3 w-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            Rate limiting
          </div>
          <div class="flex items-center">
            <svg class="h-3 w-3 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            Email activation
          </div>
        </div>
      </div>
    </div>
  </div>
</div> -->