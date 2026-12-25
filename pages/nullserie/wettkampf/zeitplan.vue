<script setup>
definePageMeta({ sprachen: { de: "/wettkampf/zeitplan", en: "/en/race/schedule" } });
const titel = "Eskalation Frankfurt · Nullserie · Zeitplan";
const text =
  "Samstag, 27. Februar 2027 im MyZeil Frankfurt: Startnummern ab 8:30 Uhr, Kalibrierung 10–11 Uhr, Abnahme 11–14 Uhr, Siegerehrung um 14:30 Uhr (vorläufig).";

useSeoMeta({
  title: "Zeitplan",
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
      <PageIntro title="Zeitplan">
        <p>
          Samstag, 27. Februar 2027 im MyZeil. Die Zeiten sind vorläufig –
          rechne damit, dass sich noch etwas verschiebt.
        </p>
      </PageIntro>

      <ul class="ablauf-liste mb-6">
        <li>
          <span class="zeit has-text-right">08:30&thinsp;–&thinsp;09:30</span>
          <span>
            <strong class="is-block">Ausgabe der Startnummern</strong>
            Vor dem Start schauen wir uns deine Ausrüstung an.
          </span>
        </li>
        <li>
          <span class="zeit has-text-right">10:00&thinsp;–&thinsp;10:45</span>
          <span>
            <strong class="is-block">Kalibrierung (1.&nbsp;Durchgang)</strong>
            Alle laufen die stehende Treppe hoch. Deine Zeit legt deinen
            Startplatz in der Abnahme fest.
          </span>
        </li>
        <li>
          <span class="zeit has-text-right">11:00&thinsp;–&thinsp;13:45</span>
          <span>
            <strong class="is-block">Abnahme (2.&nbsp;Durchgang)</strong>
            Die Treppe fährt dir entgegen. Die Schnellsten der Kalibrierung
            starten zuerst, Frauen und Männer im Wechsel. Jede:r läuft allein,
            niemand gegeneinander.
          </span>
        </li>
        <li>
          <span class="zeit has-text-right">14:00</span>
          <span>
            <strong class="is-block">Feierabend</strong>
            Der letzte Takt endet um 13:45. Danach startet niemand mehr zur
            Abnahme – auch wenn noch nicht alle dran waren.
          </span>
        </li>
        <li>
          <span class="zeit has-text-right">14:30</span>
          <span>
            <strong class="is-block">Siegerehrung</strong>
            Platz 1 bis 3 der Abnahme, jeweils bei Frauen und Männern.
          </span>
        </li>
      </ul>

      <h2 class="title is-4">Der Takt</h2>

      <div class="content">
        <p>
          Die Treppe gehört uns nicht allein. Wir laufen im Wechsel mit dem
          laufenden Betrieb:
          <strong>15 Minuten wir, 15 Minuten Besucher.</strong>
          Dazwischen wird die Treppe geleert und umgestellt.
        </p>
      </div>

      <TaktLeiste class="mb-5" />

      <h2 class="title is-4 mt-6">Keine Startslots</h2>

      <div class="content">
        <p>
          Du suchst dir keine Startzeit aus. Die Kalibrierung läuft gleich zu
          Beginn, in den ersten beiden Takten von 10:00 bis 11:00. Da laufen
          alle. Innerhalb dieser Zeit können wir die Reihenfolge etwas
          verschieben, mehr nicht.
        </p>
        <p>
          Danach bestimmt deine Kalibrierungszeit, wann du in der Abnahme dran
          bist. Ob du überhaupt dran bist, hängt davon ab, wie viele Schnellere
          vor dir laufen. Um 14:00 ist Feierabend.
        </p>
        <p>
          <strong>Heißt für dich:</strong> Hol deine Startnummer bis 09:30 ab
          und plan den Tag bis Feierabend ein.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Startabstand in der Kalibrierung</h2>

      <div class="content">
        <p>
          Du läufst für dich, aber wahrscheinlich nicht allein auf der Treppe.
          Die nächste Person startet
          <strong>15 Sekunden</strong> nach dir.
        </p>
        <p>
          In der Abnahme ist dagegen immer nur eine Person auf der Treppe.
        </p>
      </div>

      <div class="content mt-6">
        <p>
          So läuft die Nullserie: Du bringst Flexibilität mit. Wir bringen eine
          Treppe, die es so noch nie gab.
        </p>

        <p>
          <NuxtLink to="/wettkampf/regeln" class="has-text-weight-bold gold-link"
            >Wie gelaufen und gewertet wird →</NuxtLink
          >
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ablauf-liste {
  border-top: 3px solid var(--akzent);
  border-bottom: 3px solid var(--akzent);
}

.ablauf-liste li {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.6rem 0.25rem;
}

.ablauf-liste li + li {
  border-top: 1px solid var(--bulma-border-weak);
}

.zeit {
  font-weight: 800;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  color: var(--akzent-text);
}

@media (prefers-color-scheme: dark) {
  .zeit {
    color: var(--akzent);
  }
}


</style>
