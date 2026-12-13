<!-- Kalibrierung → Abnahme → Feierabend als Leiste (Regeln, Startseite) -->
<template>
  <div class="columns is-mobile is-gapless ablauf">
    <div class="column has-text-centered">
      <p class="ablauf-nr">1</p>
      <p class="ablauf-name">Kalibrierung</p>
      <p class="ablauf-text">die Treppe steht</p>
    </div>
    <div class="column has-text-centered">
      <p class="ablauf-nr">2</p>
      <p class="ablauf-name">Abnahme</p>
      <p class="ablauf-text">die Treppe fährt abwärts</p>
    </div>
    <div class="column has-text-centered">
      <p class="ablauf-nr">⏻</p>
      <p class="ablauf-name">Feierabend</p>
      <p class="ablauf-text">danach startet niemand mehr</p>
    </div>
  </div>
</template>

<style scoped>
.ablauf {
  border-top: 3px solid #dab15e;
  border-bottom: 3px solid #dab15e;
  padding: 0.75rem 0;
}

.ablauf-nr {
  font-size: clamp(1.3rem, 6.5vw, 2rem);
  font-weight: 800;
  line-height: 1.1;
  color: #8c6a22;
}

.ablauf-name {
  font-weight: 700;
}

.ablauf-text {
  font-size: 0.8rem;
  color: var(--bulma-text-weak);
  padding: 0 0.25rem;
}

@media (prefers-color-scheme: dark) {
  .ablauf-nr {
    color: #dab15e;
  }
}
</style>
