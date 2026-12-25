<!-- Wie voll die Nullserie ist: verkaufte Startplätze von STARTPLAETZE.
     kompakt: nur die Skala, ohne Überschrift (mobiles Menü). Auf /en/… englisch. -->
<script setup>
import { STARTPLAETZE } from "~/startgebuehr.js";

defineProps({ kompakt: Boolean });

const { tickets } = useTickets();
const gebucht = computed(() => Math.min(tickets.value?.count ?? 0, STARTPLAETZE));

const englisch = useEnglisch();
const relativ = computed(
  () => new Intl.RelativeTimeFormat(englisch.value ? "en" : "de", { numeric: "auto" }),
);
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
      return relativ.value.format(Math.round(wert), einheit);
    }
    wert /= teiler;
  }
});
</script>

<template>
  <div v-if="tickets?.count" class="verkauft is-size-7">
    <p v-if="!kompakt" class="is-flex is-justify-content-space-between mb-1">
      <strong>{{ englisch ? "Spots taken" : "Auslastung" }}</strong>
      <span v-if="zuletzt" class="has-text-grey">{{
        englisch ? `updated ${zuletzt}` : `${zuletzt} geändert`
      }}</span>
    </p>

    <progress class="progress is-small mb-1" :value="gebucht" :max="STARTPLAETZE" />
    <!-- die Zahl läuft unter dem Balken mit; ausgebucht ersetzt sie das Maximum -->
    <p class="is-flex">
      <span :style="{ flexBasis: `${(gebucht / STARTPLAETZE) * 100}%` }" class="anzahl">{{ gebucht }}</span>
      <span v-if="gebucht < STARTPLAETZE" class="is-flex-grow-1 has-text-right pl-2">{{ STARTPLAETZE }}</span>
    </p>
  </div>
</template>

<style scoped>
.verkauft {
  --gebucht: var(--akzent-text);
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

@media (prefers-color-scheme: dark) {
  .verkauft {
    --gebucht: var(--akzent);
  }
}
</style>
