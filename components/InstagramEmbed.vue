<!-- Einzelner Instagram-Beitrag, eingebettet über Instagrams embed.js.
     url: Link zum Beitrag (Pflicht). -->
<script setup>
const { url } = defineProps({
  url: { type: String, required: true },
});

onMounted(() => {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }

  const script = document.createElement("script");
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
});
</script>

<template>
  <div class="instagram">
    <blockquote
      class="instagram-media"
      :data-instgrm-permalink="url"
      data-instgrm-version="14"
    >
      <a :href="url" target="_blank" rel="noopener">Reel auf Instagram</a>
    </blockquote>
  </div>
</template>

<style scoped>
.instagram {
  max-width: 400px;
  margin: 0 auto;
}
</style>
