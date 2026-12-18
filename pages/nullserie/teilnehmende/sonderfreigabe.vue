<script setup>
// Persönlicher Link für Leute, die wir kennen oder die uns empfohlen wurden.
// Nicht in der Navigation, nicht in der Sitemap, nicht in Suchmaschinen.
// Reihenfolge: worum es geht → warum du dabei bist → worauf du dich einstellst
// → was du brauchst → was es kostet → anmelden.
import { stufen, aktiveStufe } from "~/startgebuehr.js";

// Vorschau beim Teilen (WhatsApp & Co.): wer, was, wann, wo
const titel = "Sonderfreigabe für Nullserie @ Eskalation Frankfurt";
const text =
  "Die Nullserie ist nur auf Einladung. Für dich machen wir eine Ausnahme: die Sonderfreigabe. Treppenlauf gegen die Rolltreppe · Sa, 27.02.2027 · MyZeil Frankfurt";

useSeoMeta({
  title: "Sonderfreigabe",
  robots: "noindex, nofollow",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

// heutige Stufe und die teureren danach – damit der Preis nie veraltet
const aktiv = aktiveStufe();
const aktuell = stufen[aktiv];
const danach = aktiv < 0 ? [] : stufen.slice(aktiv + 1);
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Sonderfreigabe">
        <p>
          In der Fertigung heißt so die Erlaubnis, ein Teil freizugeben, obwohl
          es eine Vorgabe nicht erfüllt. Diese Freigabe bekommst du.
        </p>
      </PageIntro>

      <FaktenLeiste
        class="mb-4"
        :fakten="[
          { heading: 'Samstag', title: '27.02.', sub: '2027' },
          { heading: 'Uhrzeit', title: '10–14', sub: 'geplant' },
          { heading: 'Frankfurt', title: 'MyZeil' },
        ]"
      />

      <div class="content">
        <h3>Worum es geht</h3>
        <p>
          Du läufst die 47 m lange Rolltreppe im MyZeil hoch, allein, nicht im
          Team. Erst in der <strong>Kalibrierung</strong>: Die Treppe steht,
          deine Zeit legt deinen Startplatz fest. Dann in der
          <strong>Abnahme</strong>: Die Treppe fährt dir entgegen.
        </p>
      </div>

      <TaktLeiste class="mb-5" />

      <div class="content">
        <p>
          Die Nullserie ist die erste Ausgabe. So heißen in der Industrie die
          ersten Stücke vom Band, bevor in Serie gefertigt wird. Es wird
          gelaufen und gewertet.
          <NuxtLink to="/" class="gold-link">Mehr zur Nullserie →</NuxtLink>
        </p>

        <h3>Warum du dabei bist</h3>
        <p>
          Mitlaufen darf eigentlich nur, wer schon bei einem unserer Wettkämpfe
          am Start war. Diese Leute wissen, dass beim ersten Mal nicht alles
          glatt läuft, und starten dennoch.
        </p>
        <p>
          Du warst noch nicht dabei. Dennoch kennen wir dich – oder jemand hat
          dich empfohlen, dem wir vertrauen. Das reicht uns.
          <strong>Der Link gilt für dich.</strong> Bitte gib ihn nicht weiter.
        </p>

        <h3>Darauf stellst du dich ein</h3>
      </div>

      <div class="notification is-warning is-light content">
        <p>
          <strong>Es wird ruckeln.</strong> Abläufe, Zeitplan und Technik laufen
          zum ersten Mal unter Last. Nicht alles wird glatt gehen.
        </p>
        <p>
          <strong>Um 14 Uhr ist Feierabend.</strong> Anders als bei anderen
          Wettkämpfen ist nicht Schluss, wenn alle gelaufen sind, sondern zur
          festen Uhrzeit. Die Treppe gehört uns nur bis dahin.
          <span class="tag is-warning">vorläufig</span> <NuxtLink
            to="/wettkampf/zeitplan" class="gold-link">Zeitplan →</NuxtLink>
        </p>
        <p>
          <strong>Du suchst dir keine Startzeit aus.</strong> Alle laufen die
          Kalibrierung gleich zu Beginn. Danach bestimmt deine Zeit, wann du in
          der Abnahme dran bist – plan den Tag bis Feierabend ein.
        </p>
        <p>
          <strong>Es kann sein, dass sie dir nicht entgegenfährt.</strong> Wer
          bis Feierabend nicht gestartet ist, läuft keine Abnahme. Die
          Reihenfolge legt deine Kalibrierung fest: Je schneller du bist, desto
          sicherer ist dein Start.
          <NuxtLink to="/wettkampf/regeln" class="gold-link">Regeln →</NuxtLink>
        </p>
      </div>

      <div class="content">
        <h3>Was du brauchst</h3>
        <p>
          <strong>Gültige G 26.3 – oder kein Start.</strong> Gelaufen wird ohne
          Atemschutz: komplette Einsatzkleidung, dein eigenes Atemschutzgerät
          auf dem Rücken, die Maske nicht aufgesetzt.
          <NuxtLink to="/wettkampf/regeln" class="gold-link"
            >Ausrüstung im Detail →</NuxtLink
          >
        </p>

        <template v-if="aktuell">
          <h3>Was es kostet</h3>
          <p>
            <!-- teuer → günstig wie überall (Styleguide); text endet mit Punkt: „ab 11.01.“ -->
            <template v-if="danach.length">
              {{ [...danach].reverse().map((s) => `${s.preis} ${s.text}`).join(", ") }}
              –
            </template>
            <strong>aktuell {{ aktuell.preis }} {{ aktuell.text }}</strong> <NuxtLink to="/wettkampf/tickets" class="gold-link"
              >Alle Preisstufen →</NuxtLink
            >
          </p>
        </template>
      </div>

      <AnmeldeButton class="mt-5" />

      <p class="mt-6">
        <NuxtLink to="/teilnehmende/anfahrt" class="gold-link"
          >Wie du zum MyZeil kommst →</NuxtLink
        >
      </p>
    </div>
  </section>
</template>
