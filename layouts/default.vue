<script setup>
import { istNullserie, navigation as nullserieNavigation } from "~/nullserie.js";
import { stufen, aktiveStufe } from "~/startgebuehr.js";
const { event, subline } = await useEvent();

// Datums-Sticker im Hero (wie wettkampf-vorlage)
const sticker = event.startDate
  ? {
      weekday: new Date(event.startDate).toLocaleDateString("de-DE", {
        weekday: "long",
      }),
      date: new Date(event.startDate).toLocaleDateString("de-DE", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    }
  : null;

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
    "Blick von oben auf die lange, leere Rolltreppe im MyZeil in Frankfurt, ganz unten ein Feuerwehrmann in Einsatzkleidung. Unten links das Logo von Eskalation Frankfurt, rechts das Datum: Samstag, 27. Februar 2027",
  twitterTitle: shareTitle,
  twitterDescription: event.description,
});

const activeNavbar = ref(false);
const toggleNavbar = () => (activeNavbar.value = !activeNavbar.value);
// Dropdowns (mobil per Klick, Desktop per Hover) wie in der wettkampf-vorlage
const openDropdown = ref(null);
// close the mobile menu after navigating
watch(
  () => route.path,
  () => {
    activeNavbar.value = false;
    openDropdown.value = null;
  },
);
const isActive = (item) =>
  item.children
    ? item.children.some((child) => route.path === child.to)
    : route.path === ziel(item);

// Sprachumschalter neben dem Titel, nur auf Seiten mit Gegenstück
// (definePageMeta({ sprachen: { de: "/…", en: "/en/…" } }))
const sprachen = computed(() => route.meta.sprachen);
const aktiveSprache = computed(
  () =>
    sprachen.value &&
    Object.keys(sprachen.value).find((k) => sprachen.value[k] === route.path),
);

// Auf /en: englische Beschriftung und englische Startseite (labelEn/toEn in nullserie.js)
const englisch = computed(() => aktiveSprache.value === "en");
const beschriftung = (item) => (englisch.value && item.labelEn) || item.label;
const ziel = (item) => (englisch.value && item.toEn) || item.to;

// Subdomain: Nullserie mit Unterseiten (nullserie.js); Hauptseite verlinkt nie zur Nullserie
const navigation = aufNullserie
  ? nullserieNavigation
  : [{ to: "/", label: "Startseite" }];

// Anmelde-Button rechts in der Navigation, nur auf der Subdomain und solange eine Stufe gilt.
// <a href> statt NuxtLink: /anmelden leitet serverseitig zu Stripe weiter.
const aktuelleStufe = aufNullserie ? stufen[aktiveStufe()] : null;
const cta = computed(() =>
  aktuelleStufe
    ? {
        label: `${englisch.value ? "Sign up" : "Anmelden"}: ${aktuelleStufe.preis}`,
        href: "/anmelden",
      }
    : null,
);
// Hinweis über jeder Seite der Nullserie (wie site.notice in der wettkampf-vorlage),
// nicht auf der Einladungsseite selbst und nicht nach der Anmeldung
const zeigeHinweis = computed(
  () =>
    aufNullserie &&
    !["/teilnehmende/einladung", "/angemeldet", "/anmeldung", "/en"].includes(route.path),
);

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
    { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
    { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  ],
});
</script>

<template>
  <div class="columns is-gapless is-desktop" style="min-height: 100vh">
    <div class="column is-5-desktop hero-column">
      <!-- @ mobile + tablet -->
      <div class="is-hidden-desktop hero-image" style="min-height: 50vh"></div>

      <!-- @ desktop -->
      <div
        class="is-hidden-touch hero-image"
        style="position: fixed; width: 42%; height: 100%"
      ></div>

      <!-- Bildmarke + Datum: Desktop oben auf Höhe der Navigation, mobil am unteren Rand des Bilds -->
      <div class="hero-brand">
        <!-- Titel steht nicht mehr im Text: das Logo (Bildmarke + Schriftzug) ist die Überschrift -->
        <h1 class="hero-logo">
          <NuxtLink to="/">
            <img src="/images/logo.svg" :alt="event.name" />
          </NuxtLink>
        </h1>

        <p
          v-if="sticker"
          class="sticker box has-background-primary has-text-primary-invert has-text-centered px-4 py-2"
        >
          <span class="is-block is-size-7 is-uppercase">{{
            sticker.weekday
          }}</span>
          <span
            class="is-block is-size-6 has-text-weight-bold"
            >{{ sticker.date }}</span
          >
        </p>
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
        style="position: fixed; right: 0px; bottom: 0px; z-index: 30"
        ><img
          :src="'/qr-code.svg'"
          alt="QR-Code anzeigen"
          style="opacity: 0.1; height: 20px; margin: 10px"
      /></a>

      <section class="section pb-0">
        <div class="container is-max-desktop">
          <nav class="navbar is-transparent" aria-label="Hauptnavigation">
            <div class="navbar-brand">
              <!-- mobil: Sprachumschalter links, ohne das Menü öffnen zu müssen -->
              <div v-if="aktiveSprache" class="navbar-item is-hidden-desktop">
                <SprachWechsel
                  :de="sprachen.de"
                  :en="sprachen.en"
                  :aktiv="aktiveSprache"
                />
              </div>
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
                <template v-for="item in navigation" :key="item.label">
                  <div
                    v-if="item.children"
                    class="navbar-item has-dropdown is-hoverable"
                    :class="{
                      'is-active': openDropdown === item.label,
                      'is-current': isActive(item),
                    }"
                  >
                    <a
                      class="navbar-link"
                      @click="
                        openDropdown =
                          openDropdown === item.label ? null : item.label
                      "
                      >{{ beschriftung(item) }}</a
                    >
                    <div class="navbar-dropdown">
                      <NuxtLink
                        v-for="child in item.children"
                        :key="child.to"
                        :to="child.to"
                        class="navbar-item"
                        :class="{ 'is-selected': isActive(child) }"
                        >{{ beschriftung(child) }}</NuxtLink
                      >
                    </div>
                  </div>

                  <NuxtLink
                    v-else
                    :to="ziel(item)"
                    class="navbar-item"
                    :class="{ 'is-selected': isActive(item) }"
                    >{{ beschriftung(item) }}</NuxtLink
                  >
                </template>
              </div>
              <div v-if="aktiveSprache || cta" class="navbar-end">
                <div v-if="aktiveSprache" class="navbar-item is-hidden-touch">
                  <SprachWechsel
                    :de="sprachen.de"
                    :en="sprachen.en"
                    :aktiv="aktiveSprache"
                  />
                </div>
                <div v-if="cta" class="navbar-item">
                  <a :href="cta.href" class="button cta has-text-weight-bold">{{
                    cta.label
                  }}</a>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </section>

      <section v-if="zeigeHinweis" class="section pb-0">
        <div class="container is-max-desktop">
          <div class="notification einladung-hinweis py-3">
            <strong>Nur auf Einladung.</strong> Mitlaufen kann, wer schon bei
            einem unserer Wettkämpfe am Start war.
            <NuxtLink to="/teilnehmende/einladung" class="gold-link"
              >Wer eingeladen ist →</NuxtLink
            >
          </div>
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

/* Hero: Bild, Bildmarke, Datums-Sticker (Platzierung wie wettkampf-vorlage) */
.hero-column {
  position: relative;
}
.hero-image {
  background-image: url(/images/hero.jpg);
  background-size: cover;
  background-position: 50% 50%;
}
/* mobil: gleicher weicher Schatten, hier aus der Ecke unten links (Bildmarke) */
.hero-image.is-hidden-desktop {
  position: relative;
}
.hero-image.is-hidden-desktop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(
    ellipse 75% 40% at 0% 100%,
    rgb(0 0 0 / 0.7),
    rgb(0 0 0 / 0.35) 45%,
    transparent 100%
  );
  pointer-events: none;
}
.hero-brand {
  position: absolute;
  left: 1.5rem;
  right: 1.5rem;
  bottom: 1.5rem;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  z-index: 10;
}
/* feste Breite statt width: auto, sonst verschwinden SVGs ohne width/height */
.hero-logo {
  flex: 0 1 220px;
  min-width: 0;
}
.hero-logo img {
  display: block;
  width: 100%;
  max-height: 110px;
  object-fit: contain;
  object-position: left bottom;
  filter: drop-shadow(0 2px 8px rgb(0 0 0 / 0.35));
}
@media screen and (min-width: 1024px) {
  /* Bildmarke vertikal mittig zur Navigation (.section oben 3rem, Navbar 3.25rem),
     Sticker-Oberkante bündig mit dem ersten Absatz darunter (+ .section 3rem) */
  .hero-brand {
    --logo-hoehe: 60px;
    --nav-mitte: calc(3rem + 3.25rem / 2);
    --inhalt-oben: calc(3rem + 3.25rem + 3rem);
    position: fixed;
    top: calc(var(--nav-mitte) - var(--logo-hoehe) / 2);
    bottom: auto;
    left: 1.5rem;
    right: auto;
    width: calc(42% - 3rem);
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: calc(var(--inhalt-oben) - var(--nav-mitte) - var(--logo-hoehe) / 2);
  }
  /* weicher Schatten aus der Ecke oben rechts, damit die weiße Bildmarke steht;
     läuft ohne Kante ins Foto aus */
  .hero-image.is-hidden-touch::after {
    content: "";
    position: absolute;
    inset: 0;
    background: radial-gradient(
      ellipse 75% 40% at 100% 0%,
      rgb(0 0 0 / 0.7),
      rgb(0 0 0 / 0.35) 45%,
      transparent 100%
    );
    pointer-events: none;
  }
  .hero-logo {
    flex: none;
    width: auto;
  }
  .hero-logo img {
    width: auto;
    height: var(--logo-hoehe);
    max-height: none;
  }
}
.sticker.box {
  flex: none;
  margin: 0;
  line-height: 1.15;
  white-space: nowrap;
  transform: rotate(-4deg);
}

/* navigation: active page in the gold accent, burger in text colour */
.navbar-burger {
  color: inherit;
}
.navbar-item.is-selected,
.navbar-item.is-selected:hover,
.navbar-item.has-dropdown.is-current > .navbar-link {
  background: transparent;
  color: inherit;
  font-weight: 600;
  box-shadow: inset 0 -3px 0 #dab15e;
}
/* Dropdown: aktive Unterseite fett auf hellem Gold statt Bulmas blauem Hintergrund
   (schwarze Schrift auf Blau war im Light Mode kaum lesbar) */
.navbar.is-transparent .navbar-dropdown a.navbar-item.is-selected,
.navbar.is-transparent .navbar-dropdown a.navbar-item.is-selected:hover {
  box-shadow: inset 3px 0 0 #dab15e;
  background-color: rgb(218 177 94 / 0.15);
  color: var(--bulma-text-strong);
  font-weight: 600;
}

/* Gold für Links und Anmelde-Button (Nullserie) */
.gold-link {
  color: #8c6a22;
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
@media (prefers-color-scheme: dark) {
  .gold-link {
    color: #dab15e;
  }
}
</style>
