<script setup>
definePageMeta({ sprachen: { de: "/", en: "/en" } });

const nullserieTitel = "Eskalation Frankfurt · Nullserie";
const nullserieText =
  "Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe – am 27. Februar 2027 im MyZeil Frankfurt. Die erste Ausgabe: echt, aber noch nicht fertig. Nur auf Einladung.";

useSeoMeta({
  title: "Nullserie",
  robots: "noindex, nofollow",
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
            Echte Zeit. Echte Wertung. Echte Sieger.<br />
            Und eine Treppe, die nicht auf dich wartet.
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
          <InstagramEmbed url="https://www.instagram.com/reel/DgNxVs3NIkp/" />
        </div>
      </div>

      <div class="columns is-mobile is-gapless fakten mb-6">
        <div class="column has-text-centered">
          <p class="fakt-zahl">27.02.</p>
          <p class="fakt-text">Samstag · 2027</p>
        </div>
        <div class="column has-text-centered">
          <p class="fakt-zahl">10–14</p>
          <p class="fakt-text">Uhr · geplant</p>
        </div>
        <div class="column has-text-centered">
          <p class="fakt-zahl">MyZeil</p>
          <p class="fakt-text">Frankfurt</p>
        </div>
      </div>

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
          Erst läufst du die stehende Treppe hoch, gegen die Uhr. Deine Zeit
          legt fest, wann du in der Abnahme dran bist. Dann fährt sie dir
          entgegen.
          <strong
            >Dein Ziel: oben ankommen. Ihr Ziel: dich wieder nach unten
            bringen.</strong
          >
        </p>
        <p>
          <NuxtLink to="/wettkampf/regeln" class="has-text-weight-bold gold-link"
            >Regeln, Ausrüstung und Wertung →</NuxtLink
          >
        </p>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <h2 class="title is-4 mt-6">Startgebühr</h2>

      <div class="content">
        <p>
          Je früher du dich anmeldest, desto günstiger. Wer zu spät kommt, zahlt
          drauf.
          <NuxtLink to="/wettkampf/tickets" class="gold-link"
            >Alle Preisstufen →</NuxtLink
          >
        </p>
      </div>

      <AnmeldeButton />

      <p class="is-size-5 has-text-weight-bold mt-6">
        Steig auf. Oder die Treppe schickt dich zurück. 🦾
      </p>
    </div>
  </section>
</template>

<style scoped>
.fakten {
  border-top: 3px solid #dab15e;
  border-bottom: 3px solid #dab15e;
  padding: 0.75rem 0;
}

.fakt-zahl {
  font-size: clamp(1.3rem, 6.5vw, 2rem);
  white-space: nowrap;
  font-weight: 800;
  line-height: 1.1;
  color: #8c6a22;
}

.fakt-text {
  font-size: 0.8rem;
  color: var(--bulma-text-weak);
}

.intro-reel .is-narrow {
  min-width: 326px;
}

/* dunkles Gold ist auf dunklem Grund zu schwach */
@media (prefers-color-scheme: dark) {
  .fakt-zahl {
    color: #dab15e;
  }
}
</style>
