<script setup>
definePageMeta({ sprachen: { de: "/teilnehmende/anfahrt", en: "/en/participants/getting-there" } });
const titel = "Eskalation Frankfurt · Nullserie · Anfahrt";
const text =
  "So kommst du zum MyZeil, Zeil 106 in Frankfurt: mit S- und U-Bahn bis Hauptwache oder mit dem Auto in die Tiefgarage MyZeil / PalaisQuartier.";

useSeoMeta({
  title: "Anfahrt",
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
      <PageIntro title="Anfahrt">
        <p>
          Die Treppe steht mitten in der Stadt: im MyZeil an der Zeil, ein paar
          Schritte von der Hauptwache.
        </p>
      </PageIntro>

      <div class="content">
        <address class="adresse">
          <strong>MyZeil</strong><br />
          Zeil 106<br />
          60313 Frankfurt am Main<br />
          <a :href="karte" target="_blank" rel="noopener" class="gold-link"
            >Auf der Karte →</a
          >
        </address>

        <h3>Mit S- und U-Bahn</h3>
        <p>
          Am einfachsten: bis <strong>Hauptwache</strong>, dort halten S- und
          U-Bahnen. Von der Hauptwache sind es nur wenige Schritte die Zeil
          entlang. Auch die Konstablerwache liegt in Laufweite.
        </p>

        <h3>Mit dem Auto</h3>
        <p>
          Direkt am MyZeil liegt die Tiefgarage
          <strong>MyZeil / PalaisQuartier</strong> (Große Eschenheimer
          Straße 10–14).
        </p>

        <div class="notification is-warning is-light">
          <p>
            <strong>Einfahrtshöhe 2,10 m.</strong> Mit dem MTW oder einem
            anderen hohen Fahrzeug passt du dort nicht hinein. Samstags ist die
            Innenstadt voll – plan genug Zeit für die Parkplatzsuche ein.
          </p>
        </div>

        <h3>Mit Begleitung</h3>
        <p>
          Bring mit, wer dich anfeuern will. Das MyZeil hat an dem Tag ganz
          normal geöffnet – wer zuschaut, kann vorher oder danach shoppen gehen.
        </p>

        <h3>Mit Ausrüstung</h3>
        <p>
          Deine Einsatzkleidung und dein Atemschutzgerät bringst du selbst mit.
          <NuxtLink to="/wettkampf/bedingungen#ausruestung" class="gold-link"
            >Was genau →</NuxtLink
          >
        </p>
        <p>
          Wo du dich umziehst und deine Sachen lässt, und wo wir uns treffen,
          erfährst du rechtzeitig vor dem Wettkampf.
          <span class="tag is-warning is-light">wird festgelegt</span>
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
