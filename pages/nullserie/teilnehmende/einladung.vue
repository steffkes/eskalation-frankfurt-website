<script setup>
definePageMeta({ sprachen: { de: "/teilnehmende/einladung", en: "/en/participants/invitation" } });
const titel = "Eskalation Frankfurt · Nullserie · Einladung";
const text =
  "Mitlaufen kann, wer schon bei einem unserer Wettkämpfe am Start war. Alle anderen tragen sich in die Warteliste ein.";

useSeoMeta({
  title: "Einladung",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const wettkaempfe = [
  { name: "Schanzenlauf Oberstdorf", jahr: "2023" },
  { name: "Schachmatt Ulm", jahr: "2024" },
  { name: "Fire Trail Nesselwang", jahr: "2025" },
  { name: "Schachmatt Ulm", jahr: "2026" },
  { name: "Münsterturmlauf Ulm", jahr: "2026" },
  { name: "Munich Sunrise", jahr: "2026" },
  { name: "Fire Trail Nesselwang", jahr: "2026" },
];
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Nur auf Einladung">
        <p>
          Mitlaufen kann, wer schon bei einem dieser Wettkämpfe am Start war:
        </p>
      </PageIntro>

      <div class="content">
        <ul class="wettkaempfe">
          <li v-for="w in wettkaempfe" :key="w.name + w.jahr">
            <strong>{{ w.name }} {{ w.jahr }}</strong>
          </li>
        </ul>

        <p>
          <strong>Warum gerade du?</strong> Nicht, weil du schneller bist als
          andere. Na gut, vielleicht bist du's 😉 Aber auch, weil du schon
          einmal dabei warst, als etwas zum ersten Mal lief.
        </p>
        <p>
          Jeder dieser Wettkämpfe war neu, als du ihn gelaufen bist. Du weißt,
          dass beim ersten Mal nicht alles glatt läuft. Dennoch bist du
          gestartet. Genau diese Einstellung braucht die Nullserie.
        </p>
        <p>
          Wie schnell du sein musst, legen wir erst bei der Nullserie fest. Die
          Bestzeiten kommen, wenn alles steht.
        </p>

        <p>
          Unser Dankeschön an dich: Wer schon einmal bei uns am Start war, darf
          als Erstes ran.
          <strong
            >Bevor die Treppe allen anderen entgegenfährt, fährt sie dir
            entgegen.</strong
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Was du außerdem brauchst</h2>

      <div class="content">
        <p>
          <strong>Gültige G 26.3 – oder kein Start.</strong> Auch ohne
          Atemschutz: Eine Treppe, die dir entgegenkommt, geht ans Limit.
          Deshalb gilt die G 26.3 bei Eskalation immer für alle.
        </p>
        <p>
          Du kommst nicht aus Deutschland? Dann brauchst du die G 26.3 oder das
          Gegenstück aus deinem Land – die Tauglichkeit für
          Atemschutzgeräteträger.
        </p>
        <p>
          Dazu deine komplette Einsatzkleidung und dein eigenes
          Atemschutzgerät.
          <NuxtLink to="/wettkampf/bedingungen#ausruestung" class="has-text-weight-bold gold-link"
            >Ausrüstung im Detail →</NuxtLink
          >
        </p>
      </div>

      <Startgebuehr class="mt-6" />

      <details class="warteliste mt-6">
        <summary class="has-text-weight-bold">
          Du warst bei keinem davon dabei – willst aber unbedingt?
        </summary>
        <p class="mt-3">
          Das freut uns riesig! Die Nullserie bleibt aber bei denen, die schon
          bei einer ersten Ausgabe mit uns gelaufen sind.
        </p>
        <p class="mb-4">
          Trag dich trotzdem ein: Wir melden uns, wenn Eskalation Essen losgeht
          – und spätestens, wenn die Treppe in Frankfurt 2028 allen
          entgegenfährt.
        </p>
        <InterestForm nullserie />
      </details>
    </div>
  </section>
</template>

<style scoped>
.wettkaempfe {
  list-style: none;
  margin-left: 0;
  border-left: 3px solid var(--akzent);
  padding-left: 1rem;
}


.warteliste {
  background: var(--bulma-scheme-main-bis);
  border-radius: 6px;
  padding: 1rem 1.25rem;
}

.warteliste summary {
  cursor: pointer;
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

.warteliste summary::-webkit-details-marker {
  display: none;
}

.warteliste summary::after {
  content: "+";
}

.warteliste[open] summary::after {
  content: "–";
}

</style>
