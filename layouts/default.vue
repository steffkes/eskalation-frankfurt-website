<script setup>
import { istNullserie } from "~/nullserie.js";
const { event, subline } = await useEvent();

const activeModal = ref(false);

const route = useRoute();
const requestUrl = useRequestURL();
const aufNullserie = istNullserie(requestUrl.host);
const origin = aufNullserie ? requestUrl.origin : event.url;

const shareTitle = event.name + " · " + subline;

useSeoMeta({
  description: event.description,
  ogTitle: shareTitle,
  ogDescription: event.description,
  ogSiteName: event.name,
  ogLocale: "de_DE",
  ogUrl: () => origin + (route.path === "/" ? "" : route.path),
  ogImage: event.url + "/og.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt:
    "Blick von oben auf die lange, leere Rolltreppe im MyZeil in Frankfurt, ganz unten ein Feuerwehrmann in Einsatzkleidung",
  twitterTitle: shareTitle,
  twitterDescription: event.description,
});

const activeNavbar = ref(false);
const toggleNavbar = () => (activeNavbar.value = !activeNavbar.value);
// close the mobile menu after navigating
watch(
  () => route.path,
  () => (activeNavbar.value = false),
);

// Sprachumschalter neben dem Titel, nur auf Seiten mit Gegenstück
// (definePageMeta({ sprachen: { de: "/…", en: "/en/…" } }))
const sprachen = computed(() => route.meta.sprachen);
const aktiveSprache = computed(
  () =>
    sprachen.value &&
    Object.keys(sprachen.value).find((k) => sprachen.value[k] === route.path),
);

// Subdomain: nur Nullserie und ihre Regeln; Hauptseite verlinkt nie zur Nullserie
const navigation = aufNullserie
  ? [
      { to: "/", label: "Nullserie" },
      { to: "/regeln", label: "Regeln & Wertung" },
    ]
  : [{ to: "/", label: "Startseite" }];

useHead({
  titleTemplate: (pageTitle) =>
    [pageTitle, event.name].filter(Boolean).join(" | "),
  viewport: "width=device-width, initial-scale=1",
  htmlAttrs: { lang: "de" },
  charset: "utf-8",
  meta: [
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "apple-mobile-web-app-title", content: event.name },
  ],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify(event),
    },
  ],
  link: [
    {
      rel: "shortcut icon",
      href: "/favicon.ico",
    },
  ],
});
</script>

<template>
  <div class="columns is-gapless" style="min-height: 100vh">
    <div style="position: relative" class="column is-5">
      <!-- min-height on column needed for mobile -->
      <!-- @ mobile -->
      <div
        class="is-hidden-tablet"
        style="
          background-image: url(/images/hero.jpg);
          background-size: cover;
          background-position: 50% 50%;
          min-height: 50vh;
        "
      >
        &nbsp;
      </div>

      <!-- @ desktop -->
      <div
        class="is-hidden-touch"
        style="
          position: fixed;
          width: 42%;
          height: 100%;
          background-image: url(/images/hero.jpg);
          background-size: cover;
          background-position: 50% 50%;
        "
      >
        &nbsp;
      </div>
    </div>

    <div class="column">
      <div
        class="modal"
        :class="{ 'is-active': activeModal }"
        @click="activeModal = false"
      >
        <div class="modal-background"></div>
        <div class="modal-content">
          <p class="image">
            <img :src="'/qr-code.svg'" alt="QR-Code zu dieser Seite" />
          </p>
        </div>
      </div>
      <a
        class="is-hidden-desktop"
        @click="activeModal = true"
        style="position: fixed; right: 0px; bottom: 0px"
        ><img
          :src="'/qr-code.svg'"
          alt="QR-Code anzeigen"
          style="opacity: 0.1; height: 20px; margin: 10px"
      /></a>

      <section class="section pb-0">
        <div class="container is-max-desktop">
          <div class="content">
            <div class="kopfzeile">
              <h1 class="title">{{ event.name }}</h1>
              <SprachWechsel
                v-if="aktiveSprache"
                :de="sprachen.de"
                :en="sprachen.en"
                :aktiv="aktiveSprache"
              />
            </div>
            <p class="subtitle">{{ subline }}</p>
          </div>

          <nav class="navbar is-transparent" aria-label="Hauptnavigation">
            <div class="navbar-brand">
              <a
                role="button"
                class="navbar-burger"
                :class="{ 'is-active': activeNavbar }"
                aria-label="Menü"
                :aria-expanded="activeNavbar"
                @click="toggleNavbar"
              >
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
              </a>
            </div>

            <div class="navbar-menu" :class="{ 'is-active': activeNavbar }">
              <div class="navbar-start">
                <NuxtLink
                  v-for="item in navigation"
                  :key="item.to"
                  :to="item.to"
                  class="navbar-item"
                  :class="{ 'is-selected': route.path === item.to }"
                  >{{ item.label }}</NuxtLink
                >
              </div>
            </div>
          </nav>
        </div>
      </section>

      <slot />

      <footer class="section py-0">
        <div class="container is-max-desktop">
          <div class="content">
            <h2>Die Partner</h2>
            <p>Vielen Dank für eure sportliche Unterstützung!</p>

            <PartnerGrid class="mt-2" />
          </div>
        </div>
      </footer>

      <CompetitionsFooter :event="event" class="px-6 pb-6" />
    </div>
  </div>
</template>

<style>
@import url("bulma");

/* Bulma primary = Eskalation-Gold #dab15e */
:root {
  --bulma-primary-h: 40deg;
  --bulma-primary-s: 63%;
  --bulma-primary-l: 61%;
}

/* title row: title left, language switch right; keeps the usual title/subtitle gap */
.kopfzeile {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.kopfzeile .title {
  margin-bottom: 0;
}
/* mobile: the title needs the full width, so the flags go above it */
@media screen and (max-width: 768px) {
  .kopfzeile {
    flex-wrap: wrap;
    row-gap: 0.25rem;
  }
  .kopfzeile .sprachwechsel {
    order: -1;
    width: 100%;
  }
}

/* navigation: active page in the gold accent, burger in text colour */
.navbar-burger {
  color: inherit;
}
.navbar-item.is-selected,
.navbar-item.is-selected:hover {
  background: transparent;
  color: inherit;
  font-weight: 600;
  box-shadow: inset 0 -3px 0 #dab15e;
}
</style>
