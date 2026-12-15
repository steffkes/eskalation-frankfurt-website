<!-- Faktenleiste im klassischen Bulma-Level-Stil mit Goldakzent.
     fakten: [{ heading, title, sub? }] -->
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
        <p class="title is-3 is-size-4-mobile">{{ f.title }}</p>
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
