<script lang="ts">
  import HeroSection from '$lib/components/HeroSection.svelte';
  import PaintingDetail from '$lib/components/PaintingDetail.svelte';
  import { paintings } from '$lib/data/paintings';
  import * as m from '$paraglide/messages';
  import { languageTag } from '$paraglide/runtime';

  const heroImage = paintings[0].image;
  const locale = $derived(languageTag());
</script>

<svelte:head>
  <title>Meike — Original Gemälde</title>
</svelte:head>

<HeroSection
  imageSrc={heroImage.src}
  imageAlt={heroImage.alt[locale]}
  title={m.works_heading()}
/>

<div class="divide-y divide-gray-100">
  {#each paintings as painting, index}
    <PaintingDetail {painting} {index} />
  {/each}
</div>
