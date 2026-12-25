<!-- Der Takt als Zeitachse 10–14 Uhr: 15 Minuten wir, 15 Minuten Besucher.
     Die ersten beiden Takte sind die Kalibrierung, alle weiteren die Abnahme,
     um 14 Uhr ist Feierabend (senkrechter Strich).
     Ein Raster mit 16 Spalten (je 15 Minuten) plus einer für den Strich, damit
     Klammern, Takte und Uhrzeiten genau übereinanderliegen. Bulma hat keine
     Zeitachse. Zeilen: 1 Klammern, 2 Takte, 3 Uhrzeiten, 4 Feierabend. Auf /en/… englisch. -->
<script setup>
const START = 10; // Uhr
const ENDE = 14; // Feierabend
const KALIBRIERUNG = 2; // so viele unserer Takte gehören der Kalibrierung

const takte = Array.from({ length: (ENDE - START) * 4 }, (_, i) => {
  if (i % 2) return "besucher";
  return i / 2 < KALIBRIERUNG ? "kalibrierung" : "abnahme";
});

// Uhrzeit am Beginn jedes unserer Takte: 10:00, 10:30, 11:00 …
const uhrzeiten = takte
  .map((t, i) => ({ spalte: i + 1, minuten: START * 60 + i * 15, unserer: t !== "besucher" }))
  .filter((z) => z.unserer)
  .map((z) => ({
    spalte: z.spalte,
    text: `${Math.floor(z.minuten / 60)}:${String(z.minuten % 60).padStart(2, "0")}`,
  }));

const abnahmeAb = KALIBRIERUNG * 2 + 1; // erste Spalte der Abnahme

const englisch = useEnglisch();
const t = computed(() =>
  englisch.value
    ? {
        kalibrierung: "Calibration",
        abnahme: "Acceptance Run",
        feierabend: "Shutdown",
        beschreibung:
          `From ${START}:00 to ${ENDE}:00, taking turns: 15 minutes us, 15 minutes shoppers. ` +
          `The first ${KALIBRIERUNG} slots are the Calibration, then comes the Acceptance Run. ` +
          `Shutdown is at ${ENDE}:00.`,
      }
    : {
        kalibrierung: "Kalibrierung",
        abnahme: "Abnahme",
        feierabend: "Feierabend",
        beschreibung:
          `Von ${START} bis ${ENDE} Uhr im Wechsel: 15 Minuten wir, 15 Minuten Besucher. ` +
          `Die ersten ${KALIBRIERUNG} Takte sind die Kalibrierung, danach folgt die Abnahme. ` +
          `Um ${ENDE} Uhr ist Feierabend.`,
      },
);
</script>

<template>
  <figure class="takt-leiste" role="img" :aria-label="t.beschreibung">
    <div class="raster" aria-hidden="true">
      <span class="klammer has-text-weight-bold" :style="{ gridColumn: `1 / ${abnahmeAb - 1}` }"
        >{{ t.kalibrierung }}</span
      >
      <span class="klammer has-text-weight-bold" :style="{ gridColumn: `${abnahmeAb} / 17` }"
        >{{ t.abnahme }}</span
      >

      <span
        v-for="(t, i) in takte"
        :key="i"
        :class="['takt', t]"
        :style="{ gridColumn: i + 1 }"
      />

      <span
        v-for="z in uhrzeiten"
        :key="z.text"
        class="uhrzeit"
        :style="{ gridColumn: `${z.spalte} / span 2` }"
        >{{ z.text }}</span
      >

      <span class="feierabend-strich" />
      <span class="feierabend-text has-text-weight-bold has-text-right pr-1"
        >{{ t.feierabend }} {{ ENDE }}:00</span
      >
    </div>
  </figure>
</template>

<style scoped>
.raster {
  display: grid;
  grid-template-columns: repeat(16, 1fr) 3px;
  column-gap: 2px;
  row-gap: 0.25rem;
  font-size: 0.75rem;
  color: var(--bulma-text);
}

.feierabend-text {
  grid-row: 4;
  grid-column: 1 / 17;
}

/* senkrechter Strich bei 14 Uhr, von den Klammern bis zum Text darunter */
.feierabend-strich {
  grid-row: 1 / 5;
  grid-column: 17;
  background: var(--bulma-text-strong);
  border-radius: 2px;
}

/* Klammer über den Takten, die zu einem Lauf gehören */
.klammer {
  grid-row: 1;
  border-bottom: 2px solid var(--gold-text);
  padding-bottom: 0.15rem;
  color: var(--gold-text);
  white-space: nowrap;
}

.takt {
  grid-row: 2;
  height: 1.5rem;
  border-radius: 2px;
}

/* Uhrzeiten etwas größer als die Klammern, die sonst in die Nachbarklammer ragen */
.uhrzeit {
  grid-row: 3;
  white-space: nowrap;
  font-size: 0.8125rem;
}


/* Desktop: Beschriftungen und Balken größer, hier ist Platz */
@media screen and (min-width: 1024px) {
  .raster {
    font-size: 0.875rem;
  }
  .uhrzeit {
    font-size: 0.9375rem;
  }
  .takt {
    height: 2rem;
  }
}

/* unsere Takte: Kalibrierung heller, Abnahme volles Gold */
.kalibrierung {
  background: hsl(var(--bulma-primary-h) var(--bulma-primary-s) calc(var(--bulma-primary-l) + 18%));
}
.abnahme {
  background: var(--akzent);
}
/* Besucher: feine Schraffur, die Treppe gehört nicht uns */
.besucher {
  background: repeating-linear-gradient(45deg, var(--bulma-border) 0 1.5px, transparent 1.5px 4.5px);
}


.takt-leiste {
  --gold-text: var(--akzent-text);
}
@media (prefers-color-scheme: dark) {
  .takt-leiste {
    --gold-text: var(--akzent);
  }
}
</style>
