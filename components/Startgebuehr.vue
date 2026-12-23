<!-- Abschnitt „Startgebühr“: Überschrift, immer derselbe Satz, alle Preisstufen offen
     (heutige hervorgehoben) und Auslastung. Resttage und Anmelden stehen schon in der Leiste.
     Slot: Hinweis der Seite direkt über dem Button (optional).
     Ausgebucht entfallen Satz und Hinweis.
     Abstand nach oben gibt die Seite mit, z.B. class="mt-6".
     Nur Desktop: mobil steht das alles in der AnmeldeLeiste unten.
     Auf /en/… englisch (titel dann ebenfalls englisch übergeben). -->
<script setup>
defineProps({
  // ohne Angabe „Startgebühr“ bzw. „Entry fee“
  titel: { type: String, default: null },
});
const englisch = useEnglisch();

const { ausgebucht } = useTickets();
</script>

<template>
  <div class="is-hidden-touch">
    <h2 class="title is-4">{{ titel ?? (englisch ? "Entry fee" : "Startgebühr") }}</h2>

    <div v-if="!ausgebucht" class="content">
      <p v-if="englisch">
        The earlier you sign up, the less you pay. Late comers pay extra.
      </p>
      <p v-else>
        Je früher du dich anmeldest, desto günstiger. Wer zu spät kommt, zahlt
        drauf.
      </p>
      <slot />
    </div>

    <StartgebuehrListe v-if="!ausgebucht" />
    <Auslastung class="mt-4" />
  </div>
</template>
