<!-- Die Rolltreppe in drei Zahlen (Länge, Tempo abwärts, Fahrzeit), als FaktenLeiste; auf /en/… englisch. -->
<script setup>
// 47 m total (42 m reine Förderlänge), 0,5 m/s, 90–97 s Fahrzeit
// vertikal: 0,5 m/s × sin 30° (EN 115: >6 m Förderhöhe max. 30°) ≈ 0,25 m/s ≈ 900 m/h, nicht gemessen
const englisch = useEnglisch();
const fakten = computed(() =>
  englisch.value
    ? [
        { heading: "Length", title: "47 m" },
        { heading: "downward", title: "~900 m/h" },
        { heading: "Ride time", title: "~95 s" },
      ]
    : [
        { heading: "Länge", title: "47 m" },
        { heading: "abwärts", title: "~900 m/h" },
        { heading: "Fahrzeit", title: "~95 s" },
      ],
);
</script>

<template>
  <FaktenLeiste :fakten="fakten" />
</template>
