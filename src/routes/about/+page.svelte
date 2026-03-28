<script lang="ts">
  import * as m from '$paraglide/messages';
</script>

<svelte:head>
  <title>About — Meike</title>
</svelte:head>

<section class="max-w-2xl mx-auto px-8 py-32 text-center">
  <h1 class="font-serif text-3xl font-bold mb-8">{m.intro_heading()}</h1>
  <p class="font-sans text-base leading-relaxed text-gray-dark">{m.intro_text()}</p>
</section>
