<!-- Kalibrierung → Abnahme → Feierabend als Leiste (Regeln, Startseite), auf /en/… englisch -->
<script setup>
const englisch = useEnglisch();
const fakten = computed(() =>
  englisch.value
    ? [
        { heading: "Calibration", title: "1", sub: "the escalator stands still" },
        { heading: "Acceptance Run", title: "2", sub: "the escalator runs down" },
        { heading: "Shutdown", icon: "power", title: "Off", sub: "fixed time, no more starts" },
      ]
    : [
        { heading: "Kalibrierung", title: "1", sub: "die Treppe steht" },
        { heading: "Abnahme", title: "2", sub: "die Treppe fährt abwärts" },
        { heading: "Feierabend", icon: "power", title: "Aus", sub: "feste Uhrzeit, kein Start mehr" },
      ],
);
</script>

<template>
  <FaktenLeiste :fakten="fakten" />
</template>
