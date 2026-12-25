// https://nuxt.com/docs/api/configuration/nuxt-config
import { existsSync } from "node:fs";

// Liegt der Layer zum Entwickeln in layers/, lädt Nuxt ihn von dort –
// dann nicht zusätzlich von GitHub, sonst ist alles doppelt registriert.
// install: Nuxt installiert die Abhängigkeiten des Layers (z. B. uqr).
const devLayer = existsSync(new URL("./layers/dev-competitions", import.meta.url));

export default defineNuxtConfig({
  compatibilityDate: "2024-11-01",
  devtools: { enabled: true },
  features: {
    inlineStyles: false,
  },
  extends: devLayer
    ? []
    : // gemeinsame Basis der Wettkampfseiten, bis Layout und Bausteine
      // für alle taugen (dann zurück auf main)
      [["github:steffkes/competitions-layer#competitions-template", { install: true }]],
  modules: ["@nuxtjs/plausible"],
  // Seitenstil „Nachtschicht“ (Klasse .nacht setzt layouts/default.vue)
  css: ["~/assets/css/nacht.css"],
  // Domain setzt plugins/plausible-domain.client.js aus dem Hostnamen
  plausible: {},
});
