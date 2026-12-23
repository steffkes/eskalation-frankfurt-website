<script setup>
// Gerüst, Navigation, Partner und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout). Hier steht nur, was Frankfurt anders macht:
// die Nullserie unter eigener Subdomain mit Navigation, Hinweis und Anmelde-Button.
import { istNullserie, navigation as nullserieNavigation } from "~/nullserie.js";
import { stufen, aktiveStufe, restTage, STARTPLAETZE } from "~/startgebuehr.js";
const { event, subline } = await useEvent();

const route = useRoute();
const englisch = useEnglisch();
const requestUrl = useRequestURL();
const aufNullserie = istNullserie(requestUrl.host);

// Hauptseite verlinkt nie zur Nullserie: dort gilt die Navigation aus app.config.ts
const navigation = aufNullserie ? nullserieNavigation : undefined;

// Anmelde-Button rechts in der Navigation, nur auf der Subdomain und solange eine Stufe gilt.
// <a href> statt NuxtLink: /anmelden leitet serverseitig zu Stripe weiter.
const aktiv = aktiveStufe();
const aktuelleStufe = aufNullserie ? stufen[aktiv] : null;
const { tickets, ausgebucht } = useTickets({ immediate: aufNullserie });

// Hinweis über jeder Seite der Nullserie (wie site.notice in der wettkampf-vorlage),
// nicht auf der Einladungsseite selbst, nicht auf der Sonderfreigabe (die ist die Ausnahme)
// und nicht nach der Anmeldung; auf Englisch dieselben Seiten unter /en/…
const zeigeHinweis = computed(
  () =>
    aufNullserie &&
    ![
      "/teilnehmende/einladung",
      "/teilnehmende/sonderfreigabe",
      "/angemeldet",
      "/anmeldung",
      "/en/participants/invitation",
      "/en/participants/concession",
      "/en/signed-up",
      "/en/sign-up",
    ].includes(route.path),
);
</script>

<template>
  <CompetitionsLayout
    :event="event"
    :subline="subline"
    :origin="aufNullserie ? requestUrl.origin : undefined"
    :navigation="navigation"
    :qr-knopf="!aufNullserie"
  >
    <template v-if="aktuelleStufe" #nav-end="{ englisch }">
      <!-- nur Desktop: mobil steht der Button dauerhaft unten (AnmeldeLeiste) -->
      <div class="navbar-item is-hidden-touch">
        <!-- Preis erst ab 1216 px: zwischen 1024 und 1215 px ist die Leiste sonst zu breit -->
        <AusgebuchtButton v-if="ausgebucht" :englisch="englisch" />
        <a v-else href="/anmelden" class="button is-fullwidth cta has-text-weight-bold"
          >{{ englisch ? "Sign up" : "Anmelden"
          }}<span class="is-hidden-desktop-only">: {{ aktuelleStufe.preis }}</span></a
        >
      </div>
    </template>

    <template #notice>
      <section v-if="zeigeHinweis" class="section pb-0">
        <div class="container is-max-desktop">
          <div v-if="englisch" class="notification einladung-hinweis py-3">
            <strong>Invitation only.</strong> You can run if you've already
            started at one of our races.
            <NuxtLink to="/en/participants/invitation" class="gold-link"
              >Who's invited →</NuxtLink
            >
          </div>
          <div v-else class="notification einladung-hinweis py-3">
            <strong>Nur auf Einladung.</strong> Mitlaufen kann, wer schon bei
            einem unserer Wettkämpfe am Start war.
            <NuxtLink to="/teilnehmende/einladung" class="gold-link"
              >Wer eingeladen ist →</NuxtLink
            >
          </div>
        </div>
      </section>
    </template>

    <slot />

    <!-- mobil: Anmelde-Button immer in Reichweite (am Desktop steht er in der Navigation) -->
    <AnmeldeLeiste
      v-if="
        aktuelleStufe && !ausgebucht && !['/angemeldet', '/en/signed-up'].includes(route.path)
      "
      :preis="aktuelleStufe.preis"
      :naechster-preis="stufen[aktiv + 1]?.preis"
      :rest-tage="restTage(aktiv)"
      :plaetze="STARTPLAETZE"
      :belegt="tickets?.count ?? null"
      :englisch="englisch"
    />
  </CompetitionsLayout>
</template>

<style>
/* Bulma primary = Eskalation-Gold #dab15e (Bulma lädt der Layer vorher global) */
:root {
  --bulma-primary-h: 40deg;
  --bulma-primary-s: 63%;
  --bulma-primary-l: 61%;
  /* is-danger als Ampelrot mit weißer Schrift, Bulmas Standard ist eher pink */
  --bulma-danger-h: 0deg;
  --bulma-danger-s: 80%;
  --bulma-danger-l: 44%;
  --bulma-danger-invert-l: 100%;
  /* Gold für Text auf hellem Grund (Sprachwechsel, Links) */
  --akzent-text: #8c6a22;
}
@media (prefers-color-scheme: dark) {
  :root {
    --akzent-text: #dab15e;
  }
}

/* Gold für Links und Anmelde-Button (Nullserie) */
.gold-link {
  color: var(--akzent-text);
}
.cta {
  background: #dab15e;
  border-color: #dab15e;
  color: #09090b;
}
.cta:hover {
  background: #c99c3f;
  border-color: #c99c3f;
  color: #09090b;
}
.einladung-hinweis {
  background: rgba(218, 177, 94, 0.12);
  border-left: 3px solid #dab15e;
}
</style>
