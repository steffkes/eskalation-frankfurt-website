<script setup>
// English version of pages/nullserie/angemeldet.vue. Stripe always redirects to the
// German page; this one is reached via the language switch.
definePageMeta({ sprachen: { de: "/angemeldet", en: "/en/signed-up" } });

useSeoMeta({
  title: "Signed up – Pilot Run",
  robots: "noindex, nofollow",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="fakt-label mb-3">Payment received</p>
      <h1 class="title is-2">You're in.</h1>

      <div class="content is-size-5">
        <p>
          You're officially signed up for the
          <strong>Pilot Run on Saturday, 27 February 2027</strong>. No more
          forms, no tedious registration. There's nothing else you need to do.
        </p>
      </div>

      <div class="content">
        <p>
          Well, one thing: the escalator doesn't take a break over Christmas.
          Best if you don't either.
        </p>

        <h2 class="title is-5">Until then</h2>
        <ul>
          <li>
            <strong>Check your G 26.3</strong> – or your country's equivalent.
            Valid on race day – or no start.
          </li>
          <li>
            Read the <NuxtLink to="/en/race/rules">rules</NuxtLink> and
            <NuxtLink to="/en/race/conditions">general conditions</NuxtLink>
            – including gear and the liability waiver.
          </li>
          <li>
            The provisional
            <NuxtLink to="/en/race/schedule">schedule</NuxtLink> is already
            up. Start intervals and cut-offs will follow by email.
          </li>
        </ul>

        <p class="mt-5"><strong>See you in Frankfurt at the end of February at the latest.</strong></p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fakt-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.1em 0.5em;
  border-radius: 3px;
  background: #dab15e;
  color: #09090b;
}
</style>
