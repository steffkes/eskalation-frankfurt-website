<!-- Wie voll die Nullserie ist: verkaufte Startplätze auf der Skala Minimum–Maximum.
     kompakt: nur die Skala, ohne Überschrift (mobiles Menü). -->
<script setup>
defineProps({ kompakt: Boolean });

// Nullserie: 106 starten auf jeden Fall (Hausnummer vom MyZeil), bis 153 justieren wir noch
const MINIMUM = 106;
const MAXIMUM = 153;

// verkaufte Startplätze insgesamt und wann zuletzt – nur im Browser, damit die Seite nicht
// auf Stripe wartet; bei Fehler wird keine Zahl angezeigt
const { data: tickets } = useFetch("/api/tickets", {
  key: "tickets", // Button und Menü teilen sich einen Abruf
  dedupe: "defer",
  server: false,
  lazy: true,
});

const relativ = new Intl.RelativeTimeFormat("de", { numeric: "auto" });
const zuletzt = computed(() => {
  if (!tickets.value?.last) return null;
  let wert = (new Date(tickets.value.last) - Date.now()) / 1000;
  const einheiten = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  for (const [teiler, einheit] of einheiten) {
    if (Math.abs(wert) < teiler) {
      return relativ.format(Math.round(wert), einheit);
    }
    wert /= teiler;
  }
});
</script>

<template>
  <div v-if="tickets?.count" class="verkauft is-size-7">
    <p v-if="!kompakt" class="is-flex is-justify-content-space-between mb-1">
      <strong>Auslastung</strong>
      <span v-if="zuletzt" class="has-text-grey">{{ zuletzt }} geändert</span>
    </p>

    <!-- zwei Abschnitte, so breit wie ihr Anteil: bis zum Minimum, dann der Spielraum -->
    <div class="is-flex">
      <div :style="{ flex: MINIMUM }">
        <progress class="progress is-small mb-1" :value="Math.min(tickets.count, MINIMUM)" :max="MINIMUM" />
        <!-- die Zahl läuft unter dem Balken mit, höchstens bis 106 – dort ersetzt sie die 106 -->
        <p class="is-flex">
          <span :style="{ flexBasis: `${(Math.min(tickets.count, MINIMUM) / MINIMUM) * 100}%` }" class="anzahl">
            {{ tickets.count }}
          </span>
          <span v-if="tickets.count < MINIMUM" class="is-flex-grow-1 has-text-right pl-2">{{ MINIMUM }}</span>
        </p>
      </div>
      <div :style="{ flex: MAXIMUM - MINIMUM }" class="spielraum">
        <progress
          class="progress is-small mb-1"
          :value="Math.max(tickets.count - MINIMUM, 0)"
          :max="MAXIMUM - MINIMUM"
        />
        <p class="has-text-right">{{ MAXIMUM }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.verkauft {
  --gebucht: #8c6a22;
  color: var(--bulma-text);
}

.anzahl {
  min-width: max-content;
  text-align: right;
  font-weight: var(--bulma-weight-bold);
  color: var(--gebucht);
}

.progress {
  --bulma-progress-value-background-color: var(--gebucht);
}

/* Abschnitte stoßen mit kleiner Lücke aneinander */
.spielraum {
  margin-left: 2px;
}

/* Spielraum: schraffierte statt glatter Spur – Bulma kennt keine geteilten Balken */
.spielraum .progress,
.spielraum .progress::-webkit-progress-bar {
  background: repeating-linear-gradient(-45deg, var(--bulma-border) 0 3px, transparent 3px 6px);
}

@media (prefers-color-scheme: dark) {
  .verkauft {
    --gebucht: #dab15e;
  }
}
</style>
