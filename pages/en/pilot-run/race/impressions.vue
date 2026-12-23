<script setup>
// English version of pages/nullserie/wettkampf/impressionen.vue (same photos, English alt texts)
definePageMeta({ sprachen: { de: "/wettkampf/impressionen", en: "/en/race/impressions" } });

const titel = "Eskalation Frankfurt · Pilot Run · Impressions";
const text =
  "Impressions from MyZeil Frankfurt: the escalator you race against at Eskalation.";

useSeoMeta({
  title: "Impressions",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const bilder = [
  { src: "atrium-rolltreppen", breite: 1400, alt: "Escalators in the MyZeil atrium, seen from above", breit: true },
  { src: "abnahme-haende-am-handlauf", breite: 1050, alt: "Firefighter with SCBA on the escalator, both hands on the handrails" },
  { src: "abnahme-von-unten", breite: 788, alt: "Runner in turnout gear on the escalator, photographed from below, the curved ceiling above him" },
  { src: "abnahme-draufsicht", breite: 1050, alt: "Top view: runner with helmet on the escalator" },
  { src: "abnahme-von-oben", breite: 1050, alt: "View from above: two runners in turnout gear on the long escalator" },
  { src: "atrium-von-oben", breite: 1050, alt: "View from above into the atrium with the long escalators" },
  { src: "glasfassade", breite: 1050, alt: "The curved glass facade of MyZeil from the inside" },
  { src: "galerie-gelaender", breite: 1400, alt: "Curved railing on the gallery, the escalator behind it", breit: true },
  { src: "abnahme-kurz-vorm-ziel", breite: 1050, alt: "Runner in yellow turnout gear just before the top of the escalator" },
  { src: "abnahme-unter-der-kuppel", breite: 788, alt: "Runner on the escalator under the glass dome" },
  { src: "abnahme-arme-am-handlauf", breite: 788, alt: "Runner with SCBA leaning on both handrails" },
  { src: "kalibrierung-einstieg", breite: 1050, alt: "Firefighter with SCBA at the foot of the escalator" },
  { src: "kuppel-rolltreppen", breite: 1050, alt: "Escalators under the MyZeil glass dome" },
  { src: "rolltreppe-leer", breite: 1050, alt: "The empty escalator from below, lit in blue" },
  { src: "abnahme-von-hinten", breite: 1050, alt: "Runner with SCBA seen from behind on the long escalator" },
  { src: "abnahme-mitte", breite: 1050, alt: "Runner in turnout gear halfway up the escalator under the glass dome" },
  { src: "skyline-dachterrasse", breite: 1050, alt: "Frankfurt skyline from the MyZeil roof terrace", breit: true },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Impressions" />

      <!-- Bulma fixed-grid: zwei Spalten, breite Bilder über beide -->
      <div class="fixed-grid has-2-cols">
        <div class="grid">
          <figure
            v-for="bild in bilder"
            :key="bild.src"
            class="cell image"
            :class="bild.breit ? 'is-col-span-2 is-4by3' : 'is-3by4'"
          >
            <Foto
              :src="`/images/impressionen/${bild.src}.jpg`"
              :breite="bild.breite"
              :sizes="bild.breit ? '(max-width: 1023px) calc(100vw - 3rem), 50vw' : undefined"
              :alt="bild.alt"
              class="has-radius-normal"
              loading="lazy"
            />
          </figure>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Bulma kennt kein object-fit: ohne würden die Fotos in den Seitenverhältnis-Boxen verzerrt */
.image img {
  object-fit: cover;
}
</style>
