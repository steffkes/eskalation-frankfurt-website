<script setup>
const titel = "Eskalation Frankfurt · Nullserie · Impressionen";
const text =
  "Eindrücke aus dem MyZeil Frankfurt: die Rolltreppe, gegen die bei Eskalation gelaufen wird.";

useSeoMeta({
  title: "Impressionen",
  robots: "noindex, nofollow",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const bilder = [
  { src: "atrium-rolltreppen", alt: "Rolltreppen im Atrium des MyZeil, von oben", breit: true },
  { src: "abnahme-haende-am-handlauf", alt: "Feuerwehrmann mit Atemschutzgerät auf der Rolltreppe, beide Hände an den Handläufen" },
  { src: "abnahme-von-unten", alt: "Läufer in Einsatzkleidung auf der Rolltreppe, von unten fotografiert, über ihm die geschwungene Decke" },
  { src: "abnahme-draufsicht", alt: "Draufsicht: Läufer mit Helm auf der Rolltreppe" },
  { src: "abnahme-von-oben", alt: "Blick von oben: zwei Läufer in Einsatzkleidung auf der langen Rolltreppe" },
  { src: "atrium-von-oben", alt: "Blick von oben in das Atrium mit den langen Rolltreppen" },
  { src: "glasfassade", alt: "Die geschwungene Glasfassade des MyZeil von innen" },
  { src: "galerie-gelaender", alt: "Geschwungenes Geländer an der Galerie, dahinter die Rolltreppe", breit: true },
  { src: "abnahme-kurz-vorm-ziel", alt: "Läufer in gelber Einsatzkleidung kurz vor dem oberen Ende der Rolltreppe" },
  { src: "abnahme-unter-der-kuppel", alt: "Läufer auf der Rolltreppe unter der Glaskuppel" },
  { src: "abnahme-arme-am-handlauf", alt: "Läufer mit Atemschutzgerät stützt sich auf beide Handläufe" },
  { src: "kalibrierung-einstieg", alt: "Feuerwehrmann mit Atemschutzgerät am Fuß der Rolltreppe" },
  { src: "kuppel-rolltreppen", alt: "Rolltreppen unter der Glaskuppel des MyZeil" },
  { src: "rolltreppe-leer", alt: "Die leere Rolltreppe von unten, blau beleuchtet" },
  { src: "abnahme-von-hinten", alt: "Läufer mit Atemschutzgerät von hinten auf der langen Rolltreppe" },
  { src: "abnahme-mitte", alt: "Läufer in Einsatzkleidung auf halber Höhe der Rolltreppe unter der Glaskuppel" },
  { src: "skyline-dachterrasse", alt: "Frankfurter Skyline von der Dachterrasse des MyZeil", breit: true },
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
            <img
              :src="`/images/impressionen/${bild.src}.jpg`"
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
