<script setup>
const titel = "Eskalation Frankfurt · Nullserie · Startgebühr";
const text =
  "Startgebühr der Nullserie: je früher du dich anmeldest, desto günstiger. Nur auf Einladung.";

useSeoMeta({
  title: "Startgebühr",
  robots: "noindex, nofollow",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Startgebühr">
        <p>Je früher du dich anmeldest, desto günstiger.</p>
      </PageIntro>

      <StartgebuehrListe class="mb-3" />

      <p class="is-size-7 has-text-grey">
        Wer zu spät kommt, zahlt drauf.
      </p>

      <AnmeldeButton class="mt-5" />

      <h2 class="title is-4 mt-6">Wer sich anmelden kann</h2>

      <div class="content">
        <p>
          Die Nullserie läuft nur auf Einladung: Mitlaufen kann, wer schon bei
          einem unserer Wettkämpfe am Start war. Dazu brauchst du eine gültige
          G 26.3.
          <NuxtLink
            to="/teilnehmende/einladung"
            class="has-text-weight-bold gold-link"
            >Wer eingeladen ist →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Was noch offen ist</h2>

      <div class="content">
        <ul>
          <li>Wie viele Anmeldungen möglich sind</li>
        </ul>
      </div>
    </div>
  </section>
</template>

