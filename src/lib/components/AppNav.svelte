<script lang="ts">
  import * as m from '$paraglide/messages';
  import { NAV_LINKS, CONTACT_EMAIL, INSTAGRAM_URL } from '$lib/constants';
  import { buildMailtoHref } from '$lib/helpers/painting';
  import LanguageSwitcher from './LanguageSwitcher.svelte';

  const navLabels: Record<string, () => string> = {
    nav_artwork: m.nav_artwork,
    nav_available: m.nav_available,
    nav_commission: m.nav_commission,
    nav_about: m.nav_about
  };

  const contactHref = buildMailtoHref(CONTACT_EMAIL, m.nav_contact(), '');
</script>

<nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 bg-white">
  <a href="/" class="font-script text-2xl tracking-wide select-none bg-clip-text hover:text-transparent hover:[background-image:linear-gradient(to_right,#3b82f6,#8b5cf6,#d946ef,#f59e0b)] transition-all duration-300">Meike Deimel</a>

  <ul class="hidden md:flex items-center gap-10">
    {#each NAV_LINKS as link}
      <li>
        <a
          href={link.href}
          class="font-sans text-xs tracking-widest text-black hover:opacity-50 transition-opacity"
        >
          {navLabels[link.key]()}
        </a>
      </li>
    {/each}
  </ul>

  <div class="flex items-center gap-5">
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      class="text-black hover:opacity-50 transition-opacity"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    </a>

    <LanguageSwitcher />

    <a
      href={contactHref}
      class="font-sans text-xs tracking-widest border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
    >
      {m.nav_contact()}
    </a>
  </div>
</nav>

<!-- spacer so content clears fixed nav -->
<div class="h-16"></div>
