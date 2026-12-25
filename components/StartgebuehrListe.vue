<!-- Alle Preisstufen der Nullserie, teuerste oben; Daten aus startgebuehr.js, auf /en/… englisch -->
<script setup>
import { stufen, aktiveStufe } from "~/startgebuehr.js";

// status: "abgelaufen" (grau) · "aktiv" (gold) · ohne = kommt noch (normal)
const aktiv = aktiveStufe();
const englisch = useEnglisch();
const gebuehren = computed(() =>
  stufen
    .map((s, i) => ({
      ...s,
      label: englisch.value ? s.labelEn : s.label,
      text: englisch.value ? s.textEn : s.text,
      status: i < aktiv ? "abgelaufen" : i === aktiv ? "aktiv" : undefined,
    }))
    .reverse(),
);
</script>

<template>
  <ul class="gebuehren">
    <li v-for="g in gebuehren" :key="g.key" class="gebuehr" :class="g.status">
      <span class="gebuehr-zeile">
        <span class="gebuehr-name">
          <span class="label-zeile">
            <span class="fakt-label">{{ g.label }}</span>
            <span class="fakt-text">{{ g.text }}</span>
          </span>
          <span v-if="g.key === 'kaltstart' && englisch" class="fakt-text">
            The machine was still cold, not even the date was set. Whoever got
            on board back then trusted us blindly. Thank you!
          </span>
          <span v-else-if="g.key === 'kaltstart'" class="fakt-text">
            Die Maschine war noch kalt, nicht einmal der Termin stand fest. Wer da
            schon eingestiegen ist, hat uns blind vertraut. Danke dafür!
          </span>
        </span>
        <span class="fakt-zahl">{{ g.preis }}</span>
      </span>
    </li>
  </ul>
</template>

<style scoped>
.gebuehren {
  border-top: 3px solid var(--akzent);
  border-bottom: 3px solid var(--akzent);
}

.gebuehr-zeile {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
}

.label-zeile {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.gebuehr + .gebuehr {
  border-top: 1px solid var(--bulma-border-weak);
}

.gebuehr-name {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
}

.fakt-label {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.1em 0.5em;
  border-radius: 3px;
  background: var(--bulma-scheme-main-ter);
  color: var(--bulma-text-strong);
}

.fakt-text {
  font-size: 0.875rem;
  color: var(--bulma-text-weak);
}

.fakt-zahl {
  text-align: right;
  white-space: nowrap;
  font-weight: 800;
  line-height: 1.1;
  font-size: clamp(1.3rem, 6vw, 1.75rem);
  color: var(--akzent-text);
}

.gebuehr.abgelaufen .gebuehr-name,
.gebuehr.abgelaufen .fakt-zahl {
  opacity: 0.4;
}

.gebuehr.aktiv {
  background: hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l) / 0.12);
}

.gebuehr.aktiv .fakt-label {
  background: var(--akzent);
  color: #09090b;
}

.gebuehr.aktiv .fakt-text {
  color: var(--bulma-text-strong);
  font-weight: 600;
}

@media (prefers-color-scheme: dark) {
  .fakt-zahl {
    color: var(--akzent);
  }
}
</style>
