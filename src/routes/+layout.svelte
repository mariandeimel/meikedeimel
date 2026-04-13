<script lang="ts">
  import '../app.css';
  import { ParaglideJS } from '@inlang/paraglide-sveltekit';
  import { i18n } from '$lib/i18n';
  import AppNav from '$lib/components/AppNav.svelte';
  import AppFooter from '$lib/components/AppFooter.svelte';

  const { children } = $props();
</script>

<ParaglideJS {i18n}>
  <div class="flex min-h-screen flex-col">
    <AppNav />
    <main class="flex-1 flex flex-col">
      {@render children()}
    </main>
    <AppFooter />
  </div>
</ParaglideJS>
