<!-- Abschnitt „Startgebühr“: Überschrift, immer derselbe Satz, Anmelde-Button
     (mit Resttagen, aufklappbaren Preisstufen und Auslastung).
     Slot: Hinweis der Seite direkt über dem Button (optional).
     Ausgebucht entfallen Satz und Hinweis.
     Abstand nach oben gibt die Seite mit, z.B. class="mt-6".
     Nur Desktop: mobil steht das alles in der AnmeldeLeiste unten. -->
<script setup>
defineProps({
  titel: { type: String, default: "Startgebühr" },
});

const { ausgebucht } = useTickets();
</script>

<template>
  <div class="is-hidden-touch">
    <h2 class="title is-4">{{ titel }}</h2>

    <div v-if="!ausgebucht" class="content">
      <p>
        Je früher du dich anmeldest, desto günstiger. Wer zu spät kommt, zahlt
        drauf.
      </p>
      <slot />
    </div>

    <AnmeldeButton />
  </div>
</template>
