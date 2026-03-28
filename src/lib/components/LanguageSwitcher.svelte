<script lang="ts">
  import { page } from '$app/state';
  import * as m from '$paraglide/messages';
  import { languageTag } from '$paraglide/runtime';
</script>

<div class="flex items-center gap-1 font-sans text-xs tracking-widest">
  <a
    href={(page.route.id ?? '/') + page.url.hash}
    hreflang="de"
    class={languageTag() === 'de' ? 'text-black font-medium' : 'text-gray-400 hover:text-black transition-colors'}
  >
    {m.lang_de()}
  </a>
  <span class="text-gray-300">|</span>
  <a
    href={(page.route.id ?? '/') + page.url.hash}
    hreflang="en"
    class={languageTag() === 'en' ? 'text-black font-medium' : 'text-gray-400 hover:text-black transition-colors'}
  >
    {m.lang_en()}
  </a>
</div>
