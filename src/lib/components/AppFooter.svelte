<script lang="ts">
  import * as m from '$paraglide/messages';
  import { INSTAGRAM_URL } from '$lib/constants';

  const year = new Date().getFullYear().toString();
</script>

<footer class="bg-black text-white px-8 py-16 mt-24">
  <div class="mx-auto max-w-[1440px] flex flex-col items-center gap-8">
    <!-- Name -->
    <p class="font-script text-3xl tracking-wide">Meike Deimel</p>

    <!-- Links -->
    <div class="flex items-center gap-8">
      <a
        href="/imprint"
        class="font-sans text-xs tracking-widest text-gray-400 hover:text-white transition-colors"
      >
        {m.footer_imprint()}
      </a>

      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        class="text-gray-400 hover:text-white transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </a>
    </div>

    <!-- Copyright -->
    <p class="font-sans text-[10px] text-gray-500 tracking-widest">
      {m.footer_copy({ year })}
    </p>
  </div>
</footer>
