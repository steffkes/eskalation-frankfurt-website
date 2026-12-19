<!-- Steht ausgebucht an der Stelle des Anmelde-Buttons: rot wie die Ampel, nicht klickbar.
     englisch: „Sold out“ statt „Ausgebucht“. Größe gibt die Seite mit, z.B. class="is-medium". -->
<script setup>
defineProps({ englisch: Boolean });
</script>

<template>
  <span class="button is-danger is-fullwidth has-text-weight-bold">{{
    englisch ? "Sold out" : "Ausgebucht"
  }}</span>
</template>

<style scoped>
/* nicht klickbar ohne disabled/is-static, die wären blass oder grau */
.button {
  pointer-events: none;
}
</style>
