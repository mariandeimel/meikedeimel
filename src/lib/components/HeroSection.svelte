<script lang="ts">
  interface Props {
    imageSrc: string;
    imageAlt: string;
    title: string;
  }

  const { imageSrc, imageAlt, title }: Props = $props();
</script>

<section class="relative w-full h-[70vh] overflow-hidden">
  <img
    src={imageSrc}
    alt={imageAlt}
    class="absolute inset-0 w-full h-full object-cover"
  />
  <div class="absolute inset-0 bg-black/20"></div>
  <div class="absolute inset-0 flex items-end pb-16 px-10">
    <h1 class="font-serif text-white text-6xl md:text-8xl font-bold leading-tight whitespace-pre-line">
      {title}
    </h1>
  </div>
</section>
