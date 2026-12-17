<!-- Anmelde-Button mit der Gebühr, die heute gilt, darunter die Auslastung.
     <a href> statt NuxtLink: /anmelden leitet serverseitig zu Stripe weiter
     (server/middleware/anmeldung.ts), das muss ein echter Seitenaufruf sein. -->
<script setup>
import { stufen, aktiveStufe } from "~/startgebuehr.js";

const aktuell = stufen[aktiveStufe()];
</script>

<template>
  <div v-if="aktuell" class="anmelde-button">
    <p class="mb-2">
      <a href="/anmelden" class="button is-medium is-fullwidth cta has-text-weight-bold">
        Anmelden: {{ aktuell.preis }}
      </a>
    </p>

    <Auslastung class="mt-4" />
  </div>
</template>
