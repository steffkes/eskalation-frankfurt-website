<!-- Faktenleiste im klassischen Bulma-Level-Stil mit Goldakzent.
     fakten: [{ heading, title, sub?, icon? }]
     icon: "power" zeichnet ein SVG statt des Titels – ⏻ (U+23FB) fehlt
     in vielen Android-Schriften. title bleibt als Text für Screenreader. -->
<script setup>
defineProps({ fakten: { type: Array, required: true } });
</script>

<template>
  <nav class="level is-mobile fakten-leiste">
    <div
      v-for="f in fakten"
      :key="f.heading + f.title"
      class="level-item has-text-centered"
    >
      <div>
        <p class="heading">{{ f.heading }}</p>
        <p class="title is-3 is-size-4-mobile">
          <template v-if="f.icon === 'power'">
            <svg
              class="icon-power"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="3"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <path d="M12 3v9" />
              <path d="M6.3 6.3a8 8 0 1 0 11.4 0" />
            </svg>
            <span class="is-sr-only">{{ f.title }}</span>
          </template>
          <template v-else>{{ f.title }}</template>
        </p>
        <p v-if="f.sub" class="sub">{{ f.sub }}</p>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.fakten-leiste {
  border-top: 3px solid #dab15e;
  padding: 1.5rem 0;
  align-items: flex-start;
}

/* gleich breite Spalten, lange Untertitel dürfen umbrechen */
.level-item {
  flex: 1 1 0;
  min-width: 0;
  padding: 0 0.25rem;
}

/* Bulma 1 hat kein .heading mehr – klassischer Stil aus 0.9 */
.heading {
  display: block;
  font-size: 11px;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--bulma-text-weak);
}

.title {
  white-space: nowrap;
  color: #8c6a22;
}

.icon-power {
  width: 0.9em;
  height: 0.9em;
  vertical-align: -0.1em;
}

.sub {
  margin-top: 0.4rem;
  font-size: 0.8rem;
  color: var(--bulma-text-weak);
}

/* dunkles Gold ist auf dunklem Grund zu schwach */
@media (prefers-color-scheme: dark) {
  .title {
    color: #dab15e;
  }
}
</style>
