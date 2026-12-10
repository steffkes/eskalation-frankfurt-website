<template>
  <div class="columns is-mobile is-multiline is-vcentered as-grid">
    <div class="column is-3-tablet is-4-mobile has-text-centered">
      <a href="//www.myzeil.de">
        <img src="/partner/myzeil.svg" alt="MyZeil Frankfurt" />
      </a>
    </div>
    <div class="column is-5-tablet is-8-mobile has-text-centered">
      <a href="//www.johanniter.de">
        <img src="/partner/johanniter.svg" alt="Johanniter" />
      </a>
    </div>
  </div>
</template>

<style>
.as-grid img {
  filter: grayscale(1);
  mix-blend-mode: multiply;
}

/* dark mode: multiply would turn the logos black on the dark background,
   so invert them to light grey and drop the (now dark) background via screen */
@media (prefers-color-scheme: dark) {
  .as-grid img {
    filter: grayscale(1) invert(1);
    mix-blend-mode: screen;
  }
}
.as-grid img.invert {
  filter: invert(1);
}
.as-grid img.reduced {
  opacity: 0.7;
}
</style>
