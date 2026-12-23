<script setup>
definePageMeta({ sprachen: { de: "/wettkampf/impressionen", en: "/en/race/impressions" } });
const titel = "Eskalation Frankfurt · Nullserie · Impressionen";
const text =
  "Eindrücke aus dem MyZeil Frankfurt: die Rolltreppe, gegen die bei Eskalation gelaufen wird.";

useSeoMeta({
  title: "Impressionen",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const bilder = [
  { src: "atrium-rolltreppen", breite: 1400, alt: "Rolltreppen im Atrium des MyZeil, von oben", breit: true },
  { src: "abnahme-haende-am-handlauf", breite: 1050, alt: "Feuerwehrmann mit Atemschutzgerät auf der Rolltreppe, beide Hände an den Handläufen" },
  { src: "abnahme-von-unten", breite: 788, alt: "Läufer in Einsatzkleidung auf der Rolltreppe, von unten fotografiert, über ihm die geschwungene Decke" },
  { src: "abnahme-draufsicht", breite: 1050, alt: "Draufsicht: Läufer mit Helm auf der Rolltreppe" },
  { src: "abnahme-von-oben", breite: 1050, alt: "Blick von oben: zwei Läufer in Einsatzkleidung auf der langen Rolltreppe" },
  { src: "atrium-von-oben", breite: 1050, alt: "Blick von oben in das Atrium mit den langen Rolltreppen" },
  { src: "glasfassade", breite: 1050, alt: "Die geschwungene Glasfassade des MyZeil von innen" },
  { src: "galerie-gelaender", breite: 1400, alt: "Geschwungenes Geländer an der Galerie, dahinter die Rolltreppe", breit: true },
  { src: "abnahme-kurz-vorm-ziel", breite: 1050, alt: "Läufer in gelber Einsatzkleidung kurz vor dem oberen Ende der Rolltreppe" },
  { src: "abnahme-unter-der-kuppel", breite: 788, alt: "Läufer auf der Rolltreppe unter der Glaskuppel" },
  { src: "abnahme-arme-am-handlauf", breite: 788, alt: "Läufer mit Atemschutzgerät stützt sich auf beide Handläufe" },
  { src: "kalibrierung-einstieg", breite: 1050, alt: "Feuerwehrmann mit Atemschutzgerät am Fuß der Rolltreppe" },
  { src: "kuppel-rolltreppen", breite: 1050, alt: "Rolltreppen unter der Glaskuppel des MyZeil" },
  { src: "rolltreppe-leer", breite: 1050, alt: "Die leere Rolltreppe von unten, blau beleuchtet" },
  { src: "abnahme-von-hinten", breite: 1050, alt: "Läufer mit Atemschutzgerät von hinten auf der langen Rolltreppe" },
  { src: "abnahme-mitte", breite: 1050, alt: "Läufer in Einsatzkleidung auf halber Höhe der Rolltreppe unter der Glaskuppel" },
  { src: "skyline-dachterrasse", breite: 1050, alt: "Frankfurter Skyline von der Dachterrasse des MyZeil", breit: true },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Impressionen" />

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
