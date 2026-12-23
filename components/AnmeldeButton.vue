<!-- Anmelde-Button mit der Gebühr, die heute gilt, darunter ausklappbar die
     Preisstufen und die Auslastung. Ausgebucht: kein Link, keine Preise.
     preisstufen (Standard an): aus, wo die Liste schon darüber steht.
     <a href> statt NuxtLink: /anmelden leitet serverseitig zu Stripe weiter
     (server/middleware/anmeldung.ts), das muss ein echter Seitenaufruf sein.
     Auf /en/… englisch. -->
<script setup>
import { stufen, aktiveStufe, restTage } from "~/startgebuehr.js";

defineProps({
  // aus auf /wettkampf/tickets, dort steht die Liste schon drüber
  preisstufen: { type: Boolean, default: true },
});

const { ausgebucht } = useTickets();

const aktiv = aktiveStufe();
const aktuell = stufen[aktiv];
const naechste = stufen[aktiv + 1];
const rest = restTage(aktiv);

const englisch = useEnglisch();
const restText = computed(() =>
  !rest
    ? null
    : englisch.value
      ? rest === 1
        ? "Today only"
        : `${rest} days left`
      : rest === 1
        ? "Nur noch heute"
        : `Noch ${rest} Tage`,
);
</script>

<template>
  <div v-if="aktuell" class="anmelde-button">
    <!-- mobil steht der Button dauerhaft unten (AnmeldeLeiste), nicht im Inhalt -->
    <p class="mb-2 is-hidden-touch">
      <AusgebuchtButton v-if="ausgebucht" :englisch="englisch" class="is-medium" />
      <a
        v-else
        href="/anmelden"
        class="button is-medium is-fullwidth cta has-text-weight-bold"
      >
        {{ englisch ? "Sign up" : "Anmelden" }}: {{ aktuell.preis }}
      </a>
    </p>

    <details v-if="preisstufen && !ausgebucht" class="preisstufen">
      <summary class="is-flex is-justify-content-space-between">
        <span v-if="restText">
          <strong>{{ restText }} {{ aktuell.preis }}</strong
          ><template v-if="naechste"
            >, {{ englisch ? "then" : "danach" }} {{ naechste.preis }}</template
          >
        </span>
        <span v-else
          ><strong>{{ englisch ? "Currently" : "Aktuell" }} {{ aktuell.preis }}</strong></span
        >
        <span class="has-text-grey">{{ englisch ? "All price tiers" : "Alle Preisstufen" }}</span>
      </summary>
      <StartgebuehrListe class="mt-2" />
    </details>
    <p v-else-if="restText && !ausgebucht" class="frist">
      <strong>{{ restText }} {{ aktuell.preis }}</strong
      ><template v-if="naechste">, {{ englisch ? "then" : "danach" }} {{ naechste.preis }}</template>
    </p>

    <Auslastung class="mt-4" />
  </div>
</template>

<style scoped>
/* gut lesbar: die Frist ist der Grund, sich jetzt anzumelden */
.preisstufen summary,
.frist {
  font-size: 0.875rem;
}
.preisstufen summary {
  cursor: pointer;
  list-style: none;
  flex-wrap: wrap;
  gap: 0 0.75rem;
}
/* lieber eine zweite Zeile als „50 / €“ */
.preisstufen summary > span {
  white-space: nowrap;
}
.preisstufen summary::-webkit-details-marker {
  display: none;
}
.preisstufen summary > :last-child::after {
  content: " ▾";
}
.preisstufen[open] summary > :last-child::after {
  content: " ▴";
}
</style>
