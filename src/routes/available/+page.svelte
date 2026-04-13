<script lang="ts">
  import HeroSection from '$lib/components/HeroSection.svelte';
  import PaintingDetail from '$lib/components/PaintingDetail.svelte';
  import { paintings } from '$lib/data/paintings';
  import * as m from '$paraglide/messages';
  import { languageTag } from '$paraglide/runtime';

  const locale = $derived(languageTag());
  const available = paintings.filter((p) => !p.sold);
</script>

<svelte:head>
  <title>Meike Deimel — {m.nav_available()}</title>
</svelte:head>

<HeroSection
  imageSrc="https://picsum.photos/1600/900"
  imageAlt="Hero image"
  title={m.nav_available()}
/>

<div class="mx-auto max-w-[1440px]">
  {#each available as painting, index}
    <PaintingDetail {painting} {index} />
  {/each}
</div>
