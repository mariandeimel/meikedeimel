<script lang="ts">
  import { page } from '$app/state';
</script>

<div class="flex flex-col items-center justify-center flex-1 px-8 text-center">
  <p
    class="text-[8rem] md:text-[12rem] font-bold leading-none select-none"
    style="background: linear-gradient(to right, #3b82f6, #8b5cf6, #d946ef, #f59e0b); -webkit-background-clip: text; -webkit-text-fill-color: transparent;"
  >
    {page.status}
  </p>
  <p class="font-sans text-lg text-gray-mid mt-4 tracking-wide">
    This canvas is still blank.
  </p>
  <a
    href="/"
    class="mt-10 font-sans text-xs tracking-widest border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors"
  >
    BACK TO GALLERY
  </a>
</div>
