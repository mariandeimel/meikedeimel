<script lang="ts">
  import * as m from '$paraglide/messages';

  const year = new Date().getFullYear().toString();
</script>

<footer class="border-t border-gray-100 px-8 py-10 mt-24">
  <p class="font-sans text-xs text-gray-mid tracking-widest text-center">
    {m.footer_copy({ year })}
  </p>
</footer>
