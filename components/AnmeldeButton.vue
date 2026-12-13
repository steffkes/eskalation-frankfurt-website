<!-- Anmelde-Button mit der Gebühr, die heute gilt, darunter die Zahl der Buchungen.
     <a href> statt NuxtLink: /anmeldung leitet serverseitig zu Stripe weiter
     (server/middleware/anmeldung.ts), das muss ein echter Seitenaufruf sein. -->
<script setup>
import { stufen, aktiveStufe } from "~/startgebuehr.js";

const aktuell = stufen[aktiveStufe()];

// verkaufte Startplätze insgesamt und wann zuletzt – nur im Browser, damit die Seite nicht
// auf Stripe wartet; bei Fehler wird keine Zahl angezeigt
const { data: tickets } = useFetch("/api/tickets", {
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
  <div v-if="aktuell" class="anmelde-button">
    <p class="mb-2">
      <a href="/anmeldung" class="button is-medium is-fullwidth cta has-text-weight-bold">
        Anmelden: {{ aktuell.preis }}
      </a>
    </p>

    <p v-if="tickets?.count" class="verkauft has-text-centered is-size-7">
      <strong>{{ tickets.count }}×</strong> gebucht<template v-if="zuletzt"
        >, zuletzt {{ zuletzt }}</template
      >
    </p>
  </div>
</template>

<style scoped>
.verkauft {
  color: var(--bulma-text);
}

.verkauft strong {
  color: #8c6a22;
}

@media (prefers-color-scheme: dark) {
  .verkauft strong {
    color: #dab15e;
  }
}
</style>
