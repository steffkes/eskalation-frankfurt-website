<script setup>
// Gerüst, Navigation, Partner und Footer kommen aus dem Competitions-Layer
// (CompetitionsLayout). Hier steht nur, was Frankfurt anders macht:
// die Nullserie unter eigener Subdomain mit Navigation, Hinweis und Anmelde-Button.
import { istNullserie, navigation as nullserieNavigation } from "~/nullserie.js";
import { stufen, aktiveStufe, restTage, STARTPLAETZE, WARTELISTE } from "~/startgebuehr.js";
import { headerBilder, heuteInBerlin, bildDesTages } from "~/headerBilder.js";
const { event, subline } = await useEvent();

const route = useRoute();
const englisch = useEnglisch();

// Seitenstil „Nachtschicht“ (assets/css/nacht.css); hell/dunkel nach Browser-Einstellung
useHead({ htmlAttrs: { class: "nacht" } });

// Header-Bild des Tages; Tag einmal auf dem Server bestimmt, damit der Browser dasselbe zeigt
const tag = useState("header-tag", heuteInBerlin);
const hero = computed(() => headerBilder[bildDesTages(tag.value)]);
const requestUrl = useRequestURL();
const aufNullserie = istNullserie(requestUrl.host);

// Hauptseite verlinkt nie zur Nullserie: dort gilt die Navigation aus app.config.ts
const navigation = aufNullserie ? nullserieNavigation : undefined;

// Anmeldung nur auf der Subdomain und solange eine Stufe gilt, auch ausgebucht nur in der AnmeldeLeiste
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
    :hero="hero"
    :subline="subline"
    :origin="aufNullserie ? requestUrl.origin : undefined"
    :navigation="navigation"
    :qr-knopf="!aufNullserie"
  >
    <!-- Anmelde-Leiste: mobil unten am Bildschirm, am Desktop unten in der Bild-Spalte.
         Einziger Anmelde-Button, ausgebucht steht dort „Ausgebucht“ -->
    <template #hero-unten>
      <AnmeldeLeiste
        v-if="
          aktuelleStufe && !['/angemeldet', '/en/signed-up'].includes(route.path)
        "
        :preis="aktuelleStufe.preis"
        :naechster-preis="stufen[aktiv + 1]?.preis"
        :rest-tage="restTage(aktiv)"
        :plaetze="STARTPLAETZE"
        :warteliste="WARTELISTE"
        :belegt="tickets?.count ?? null"
        :ausgebucht="ausgebucht"
        :reserve-href="englisch ? '/en/participants/standby' : '/teilnehmende/reserve'"
        :englisch="englisch"
      />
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

  </CompetitionsLayout>
</template>

<style>
/* Akzentfarbe (Eskalation-Gold var(--akzent)): einzige Stelle, an der sie festgelegt wird.
   Regel (Stefan, 25.12.2026): alle Gold-Töne leiten sich hieraus ab, keine festen Werte in
   Seiten oder Komponenten. --akzent = die Farbe, --akzent-text = Schrift in der Akzentfarbe
   (auf hellem Grund dunkler), --akzent-hover = Button beim Drüberfahren, Transparenzen per
   hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l) / 0.12).
   (Bulma lädt der Layer vorher global) */
:root {
  --bulma-primary-h: 40deg;
  --bulma-primary-s: 63%;
  --bulma-primary-l: 61%;
  /* is-danger als Ampelrot mit weißer Schrift, Bulmas Standard ist eher pink */
  --bulma-danger-h: 0deg;
  --bulma-danger-s: 80%;
  --bulma-danger-l: 44%;
  --bulma-danger-invert-l: 100%;
  --akzent: hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l));
  --akzent-hover: hsl(var(--bulma-primary-h) var(--bulma-primary-s) calc(var(--bulma-primary-l) - 9%));
  /* Gold für Text auf hellem Grund (Sprachwechsel, Links): gleicher Farbton, dunkler */
  --akzent-text: hsl(var(--bulma-primary-h) var(--bulma-primary-s) 34%);
  /* Links: Farbton aus dem Layer (= primary), Text etwas dunkler wie --akzent-text */
  --bulma-link-on-scheme-l: 34%;
}
@media (prefers-color-scheme: dark) {
  :root {
    --akzent-text: var(--akzent);
    --bulma-link-on-scheme-l: 61%;
  }
}

/* Gold für Links und Anmelde-Button (Nullserie) */
.gold-link {
  color: var(--akzent-text);
}
.cta {
  background: var(--akzent);
  border-color: var(--akzent);
  color: #09090b;
}
.cta:hover {
  background: var(--akzent-hover);
  border-color: var(--akzent-hover);
  color: #09090b;
}
.einladung-hinweis {
  background: hsl(var(--bulma-primary-h) var(--bulma-primary-s) var(--bulma-primary-l) / 0.12);
  border-left: 3px solid var(--akzent);
}
</style>
