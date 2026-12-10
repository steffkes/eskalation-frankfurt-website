<script setup>
// race result: Event-ID und Anmeldeformular eintragen, sobald angelegt –
// solange leer, zeigt die Seite nur den Hinweis statt des iframes
const anmeldung = "";

useSeoMeta({
  title: "Anmeldung Nullserie",
  robots: "noindex, nofollow",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="is-size-4 has-text-weight-bold mb-3">Anmeldung Nullserie</p>

      <p class="mb-4">
        Bitte beachtet
        <NuxtLink to="/nullserie">die Startgebühr und Bedingungen</NuxtLink>
        sowie
        <NuxtLink to="/wertung">die Regeln und Ausrüstung</NuxtLink>. Gültige
        G 26.3 – oder kein Start.
      </p>

      <iframe v-if="anmeldung" :src="anmeldung" width="100%" height="700" />

      <div v-else class="notification">
        Die Anmeldung öffnet in Kürze.
      </div>
    </div>
  </section>
</template>
