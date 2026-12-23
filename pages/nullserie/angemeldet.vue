<script setup>
// Ziel nach erfolgreicher Zahlung (Stripe Payment Link → Nach der Zahlung →
// Weiterleitung): https://nullserie.eskalation-frankfurt.de/angemeldet?session_id={CHECKOUT_SESSION_ID}
// Die Session-ID wird nicht ausgewertet.
definePageMeta({ sprachen: { de: "/angemeldet", en: "/en/signed-up" } });

useSeoMeta({
  title: "Angemeldet – Nullserie",
  robots: "noindex, nofollow",
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <p class="fakt-label mb-3">Zahlung eingegangen</p>
      <h1 class="title is-2">Du bist drin.</h1>

      <div class="content is-size-5">
        <p>
          Verbindlich angemeldet für die
          <strong>Nullserie am Samstag, 27. Februar 2027</strong>. Kein
          weiteres Formular mehr, keine umständliche Registrierung. Du musst nichts weiter tun.
        </p>
      </div>

      <div class="content">
        <p>
          Na gut, eine Sache: Die Treppe macht über Weihnachten keine Pause. Du
          am besten auch nicht.
        </p>

        <h2 class="title is-5">Bis dahin</h2>
        <ul>
          <li>
            <strong>G 26.3 prüfen</strong> – oder das Gegenstück aus deinem Land.
            Gültig am Wettkampftag – oder kein Start.
          </li>
          <li>
            <NuxtLink to="/wettkampf/regeln">Regeln</NuxtLink> und
            <NuxtLink to="/wettkampf/bedingungen">Allgemeine Bedingungen</NuxtLink>
            lesen – mit Ausrüstung und Haftungsausschluss.
          </li>
          <li>
            Den vorläufigen
            <NuxtLink to="/wettkampf/zeitplan">Zeitplan</NuxtLink> gibt es
            schon. Startabstände und Cut-offs folgen per Mail.
          </li>
        </ul>

        <p class="mt-5"><strong>Wir sehen uns dann spätestens Ende Februar in Frankfurt.</strong></p>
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
