<!-- Kalibrierung → Abnahme → Feierabend als Leiste (Regeln, Startseite) -->
<script setup>
const fakten = [
  { heading: "Kalibrierung", title: "1", sub: "die Treppe steht" },
  { heading: "Abnahme", title: "2", sub: "die Treppe fährt abwärts" },
  { heading: "Feierabend", icon: "power", title: "Aus", sub: "feste Uhrzeit, kein Start mehr" },
];
</script>

<template>
  <FaktenLeiste :fakten="fakten" />
</template>
