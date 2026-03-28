<script lang="ts">
  import * as m from '$paraglide/messages';
  import { CONTACT_EMAIL } from '$lib/constants';
  import { buildMailtoHref } from '$lib/helpers/painting';

  const mailtoHref = buildMailtoHref(CONTACT_EMAIL, m.nav_commission(), '');
</script>

<svelte:head>
  <title>Anfragen — Meike</title>
</svelte:head>

<section class="min-h-[80vh] flex items-center justify-center px-8">
  <div class="max-w-md w-full text-center space-y-8">
    <h1 class="font-serif text-5xl font-bold">{m.contact_heading()}</h1>
    <p class="font-sans text-base leading-relaxed text-gray-dark">{m.contact_intro()}</p>
    <p class="font-sans text-sm text-gray-mid">{m.commission_note()}</p>
    <a
      href={mailtoHref}
      class="inline-block font-sans text-xs tracking-widest border border-black px-8 py-4 hover:bg-black hover:text-white transition-colors"
    >
      {m.contact_button()}
    </a>
  </div>
</section>
