<!-- Abschnitt „Startgebühr“: Überschrift, immer derselbe Satz, Anmelde-Button
     (mit Resttagen, aufklappbaren Preisstufen und Auslastung).
     Abstand nach oben gibt die Seite mit, z.B. class="mt-6". -->
<script setup>
defineProps({
  titel: { type: String, default: "Startgebühr" },
});
</script>

<template>
  <div>
    <h2 class="title is-4">{{ titel }}</h2>

    <div class="content">
      <p>
        Je früher du dich anmeldest, desto günstiger. Wer zu spät kommt, zahlt
        drauf.
      </p>
    </div>

    <AnmeldeButton />
  </div>
</template>
