<script setup>
// English version of pages/nullserie/teilnehmende/anfahrt.vue
definePageMeta({ sprachen: { de: "/teilnehmende/anfahrt", en: "/en/participants/getting-there" } });

const titel = "Eskalation Frankfurt · Pilot Run · Getting there";
const text =
  "How to get to MyZeil, Zeil 106 in Frankfurt: by S-Bahn and U-Bahn to Hauptwache, or by car to the MyZeil / PalaisQuartier car park.";

useSeoMeta({
  title: "Getting there",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const karte =
  "https://www.openstreetmap.org/search?query=MyZeil%2C%20Zeil%20106%2C%2060313%20Frankfurt%20am%20Main";
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Getting there">
        <p>
          The escalator is right in the city centre: at MyZeil on the Zeil, a
          few steps from Hauptwache.
        </p>
      </PageIntro>

      <div class="content">
        <address class="adresse">
          <strong>MyZeil</strong><br />
          Zeil 106<br />
          60313 Frankfurt am Main<br />
          <a :href="karte" target="_blank" rel="noopener" class="gold-link"
            >On the map →</a
          >
        </address>

        <h3>By S-Bahn and U-Bahn</h3>
        <p>
          Easiest: go to <strong>Hauptwache</strong>, where both S-Bahn and
          U-Bahn trains stop. From Hauptwache it's just a few steps along the
          Zeil. Konstablerwache is within walking distance too.
        </p>

        <h3>By car</h3>
        <p>
          Right next to MyZeil is the
          <strong>MyZeil / PalaisQuartier</strong> car park (Große Eschenheimer
          Straße 10–14).
        </p>

        <div class="notification is-warning is-light">
          <p>
            <strong>Height limit 2.10 m.</strong> A crew van or any other tall
            vehicle won't fit. On Saturdays the city centre is packed – allow
            plenty of time to find a parking space.
          </p>
        </div>

        <h3>With friends and family</h3>
        <p>
          Bring whoever wants to cheer you on. MyZeil is open as usual that day
          – whoever comes to watch can go shopping before or after.
        </p>

        <h3>With your gear</h3>
        <p>
          You bring your own turnout gear and SCBA.
          <NuxtLink to="/en/race/conditions#ausruestung" class="gold-link"
            >What exactly →</NuxtLink
          >
        </p>
        <p>
          Where you change and leave your things, and where we meet, you'll
          find out in good time before the race.
          <span class="tag is-warning is-light">to be decided</span>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.adresse {
  font-style: normal;
  border-left: 3px solid var(--akzent);
  padding-left: 1rem;
  margin-bottom: 1.5rem;
}
</style>
