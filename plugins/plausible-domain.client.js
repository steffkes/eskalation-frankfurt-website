import { event } from "~/event.js";
import { istNullserie } from "~/nullserie.js";

// Plausible kennt zwei Seiten: eskalation-frankfurt.de und nullserie.eskalation-frankfurt.de.
// Das Modul hat nur eine feste Domain – darum hier je nach Adresse setzen,
// bevor das Plausible-Plugin startet.
export default defineNuxtPlugin({
  name: "plausible-domain",
  enforce: "pre",
  setup() {
    const haupt = new URL(event.url).hostname.replace(/^www\./, "");
    useRuntimeConfig().public.plausible.domain = istNullserie(window.location.host)
      ? `nullserie.${haupt}`
      : haupt;
  },
});
