<!-- Einzelner Instagram-Beitrag. Erst ein Vorschaubild mit Play-Knopf; Instagrams embed.js
     (samt iframe und Cookies) lädt erst, wenn jemand draufdrückt. Spart mobil Daten und Ladezeit.
     url: Link zum Beitrag (Pflicht). vorschau: Bild für die Vorschau (Hochformat 9:16).
     Ohne vorschau wird wie bisher sofort eingebettet. englisch: Beschriftung auf Englisch. -->
<script setup>
const { url, vorschau, englisch } = defineProps({
  url: { type: String, required: true },
  vorschau: { type: String, default: "" },
  englisch: Boolean,
});

const geladen = ref(!vorschau);

function einbetten() {
  if (window.instgrm) {
    window.instgrm.Embeds.process();
    return;
  }
  const script = document.createElement("script");
  script.src = "https://www.instagram.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
}

async function laden() {
  geladen.value = true;
  await nextTick();
  einbetten();
}

onMounted(() => {
  if (geladen.value) einbetten();
});
</script>

<template>
  <div class="instagram">
    <button
      v-if="!geladen"
      type="button"
      class="vorschau"
      :aria-label="
        englisch
          ? 'Play reel (loads Instagram)'
          : 'Reel abspielen (lädt Instagram)'
      "
      @click="laden"
    >
      <img :src="vorschau" alt="" width="540" height="960" loading="lazy" />
      <span class="play" aria-hidden="true"></span>
      <span class="hinweis">{{
        englisch ? "Tap to load Instagram" : "Antippen lädt Instagram"
      }}</span>
    </button>
    <blockquote
      v-else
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
/* Instagram setzt min-width: 326px, das ist auf schmalen Handys breiter als die Spalte */
.instagram :deep(.instagram-media),
.instagram :deep(iframe) {
  min-width: 0 !important;
  max-width: 100% !important;
}
.vorschau {
  position: relative;
  display: block;
  width: 280px;
  max-width: 100%;
  margin: 0 auto;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  background: #000;
}
.vorschau img {
  display: block;
  width: 100%;
  height: auto;
}
.play {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 64px;
  height: 64px;
  margin: -32px 0 0 -32px;
  border-radius: 50%;
  background: rgb(0 0 0 / 0.55);
}
.play::after {
  content: "";
  position: absolute;
  left: 26px;
  top: 20px;
  border-style: solid;
  border-width: 12px 0 12px 20px;
  border-color: transparent transparent transparent #fff;
}
.hinweis {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0.5rem;
  color: #fff;
  font-size: 0.75rem;
  text-shadow: 0 1px 3px rgb(0 0 0 / 0.8);
}
</style>
