<script lang="ts">
  import type { Painting } from '$lib/types';
  import * as m from '$paraglide/messages';
  import { languageTag } from '$paraglide/runtime';
  import { formatPrice, getSubtitle, getMaterial, getAlt, buildMailtoHref } from '$lib/helpers/painting';
  import { CONTACT_EMAIL } from '$lib/constants';

  interface Props {
    painting: Painting;
    index: number;
  }

  const { painting, index }: Props = $props();

  const locale = $derived(languageTag());
  const isEven = $derived(index % 2 === 0);

  const inquiryHref = $derived(
    buildMailtoHref(
      CONTACT_EMAIL,
      m.inquiry_subject({ title: painting.title }),
      m.inquiry_body({ title: painting.title })
    )
  );
</script>

<article
  id={painting.sold ? undefined : 'available'}
  class="flex flex-col {isEven ? 'md:flex-row' : 'md:flex-row-reverse'} min-h-[80vh]"
>
  <!-- Image -->
  <div class="w-full md:w-1/2 overflow-hidden bg-gray-soft">
    <img
      src={painting.image.src}
      alt={getAlt(painting, locale)}
      class="w-full h-full object-cover"
      loading="lazy"
    />
  </div>

  <!-- Details -->
  <div class="w-full md:w-1/2 flex items-center justify-center px-10 py-16 md:py-24">
    <div class="max-w-sm w-full space-y-8">

      <!-- Title -->
      <div>
        <h2 class="font-serif text-3xl md:text-4xl font-bold tracking-wide">{painting.title}</h2>
        {#if getSubtitle(painting, locale)}
          <p class="font-sans text-sm text-gray-mid mt-1">{getSubtitle(painting, locale)}</p>
        {/if}
      </div>

      <!-- Size + Material -->
      <div class="font-sans text-sm text-gray-dark space-y-1">
        <p>{painting.size}</p>
        <p class="leading-relaxed">{getMaterial(painting, locale)}</p>
      </div>

      <!-- Year -->
      <div>
        <p class="font-sans text-[10px] tracking-widest font-semibold uppercase text-gray-mid">
          {m.label_completed()}
        </p>
        <p class="font-sans text-sm mt-1">{painting.year}</p>
      </div>

      <!-- Price / Sold -->
      {#if painting.sold}
        <p class="font-sans text-[10px] tracking-widest font-semibold uppercase">
          {m.label_sold()}
        </p>
      {:else}
        <div>
          <p class="font-sans text-[10px] tracking-widest font-semibold uppercase text-gray-mid">
            {m.label_price()}
          </p>
          <p class="font-sans text-lg mt-1">
            {painting.price !== null ? formatPrice(painting.price) : '—'}
          </p>
          <p class="font-sans text-[10px] text-gray-mid mt-1">{m.vat_note()}</p>
        </div>

        <a
          href={inquiryHref}
          class="inline-block font-sans text-xs tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors"
        >
          {m.label_inquire()}
        </a>
      {/if}

    </div>
  </div>
</article>
