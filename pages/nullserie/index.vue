<script setup>
definePageMeta({ sprachen: { de: "/", en: "/en" } });

const nullserieTitel = "Eskalation Frankfurt · Nullserie";
const nullserieText =
  "Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe – am 27. Februar 2027 im MyZeil Frankfurt. Die erste Ausgabe: echt, aber noch nicht fertig. Nur auf Einladung.";

useSeoMeta({
  title: "Nullserie",
  description: nullserieText,
  ogTitle: nullserieTitel,
  ogDescription: nullserieText,
  twitterTitle: nullserieTitel,
  twitterDescription: nullserieText,
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="columns is-desktop intro-reel">
        <div class="column content">
          <p class="is-size-4 has-text-weight-bold mb-3">Die Nullserie.</p>

          <p class="is-size-5">
            In der Industrie heißen so die ersten Stücke vom Band, bevor in
            Serie gefertigt wird. Echt, aber noch nicht fertig.
          </p>

          <p class="is-size-5 has-text-weight-bold">
            Echte Zeit. Echte Wertung. Echte Sieger:innen.<br />
            Dazu eine Treppe, die nicht auf dich wartet.
          </p>

          <p>
            Die Nullserie ist ein echter Wettkampf, in Größe und Ablauf, so wie
            er später sein soll. Aber sie ist die erste ihrer Art.
          </p>
          <p>
            <strong>Rechne mit Ruckeln.</strong> Startzeiten verschieben sich.
            Regeln werden vor Ort nachjustiert. Nicht jeder Ablauf sitzt beim
            ersten Mal.
          </p>

          <p>
            Genau dafür ist sie da: Die Kinderkrankheiten sollen jetzt auffallen
            – nicht erst im Regelbetrieb. Was wir hier lernen, legt
            Startabstände, Abläufe und Cut-offs für die Serie fest.
          </p>
        </div>

        <div class="column is-narrow">
          <InstagramEmbed
            url="https://www.instagram.com/reel/DgNxVs3NIkp/"
            vorschau="/images/testlauf/reel-vorschau.jpg"
          />
        </div>
      </div>

      <FaktenLeiste
        class="mb-2"
        :fakten="[
          { heading: 'Samstag', title: '27.02.', sub: '2027' },
          { heading: 'Uhrzeit', title: '10–14', sub: 'geplant' },
          { heading: 'Frankfurt', title: 'MyZeil' },
        ]"
      />
      <p class="mb-5">
        Das MyZeil hat an dem Tag ganz normal geöffnet. Wer dich anfeuert, kann
        vorher oder danach shoppen gehen.
      </p>

      <h2 class="title is-4">Nur auf Einladung</h2>

      <div class="content">
        <p>
          Mitlaufen kann, wer schon bei einem unserer Wettkämpfe am Start war.
          <strong
            >Bevor die Treppe allen anderen entgegenfährt, fährt sie dir
            entgegen.</strong
          >
        </p>
        <p>
          <NuxtLink
            to="/teilnehmende/einladung"
            class="has-text-weight-bold gold-link"
            >Wer eingeladen ist – und die Warteliste →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Zwei Runden gegen die Treppe</h2>

      <AblaufLeiste class="mb-4" />

      <div class="content">
        <p>
          <strong>Du läufst allein, nicht im Team.</strong> Erst die stehende
          Treppe hoch, gegen die Uhr. Deine Zeit
          legt fest, wann du in der Abnahme dran bist. Dann fährt sie dir
          entgegen. Feierabend ist zur festen Uhrzeit, nicht erst, wenn alle
          gelaufen sind.
          <strong
            >Dein Ziel: oben ankommen. Ihr Ziel: dich wieder nach unten
            bringen.</strong
          >
        </p>
        <p class="is-size-5 has-text-weight-bold">
          Ist sie zu stark, bist du zu schwach.
        </p>
        <p>
          <NuxtLink to="/wettkampf/regeln" class="has-text-weight-bold gold-link"
            >Regeln und Wertung →</NuxtLink
          >
        </p>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <Startgebuehr class="mt-6" />

      <p class="is-size-5 has-text-weight-bold mt-6">
        Steig auf. Oder die Treppe schickt dich zurück. 🦾
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Instagram braucht 326 px; mobil steht der Beitrag unter dem Text, dort nicht erzwingen */
@media screen and (min-width: 1024px) {
  .intro-reel .is-narrow {
    min-width: 326px;
  }
}
/* bis 1599 px: neben dem Reel bliebe dem Text nur ein schmaler Streifen
   (ab 1408 px auch wegen der größeren Grundschrift), daher Reel unter dem Text wie mobil */
@media screen and (max-width: 1599px) {
  .intro-reel {
    display: block;
  }
}
</style>
