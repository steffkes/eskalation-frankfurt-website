// Übergangslösung, bis die Anmeldung über race result läuft:
// /anmeldung auf der Nullserie-Subdomain leitet auf den Stripe Payment Link der Stufe weiter,
// die heute gilt. Die Links stehen nur hier, nie im Code für den Browser.
// Sobald race result in pages/nullserie/anmeldung.vue eingetragen ist,
// diese Datei löschen.
import { stufen, aktiveStufe } from "~/startgebuehr.js";
import { istNullserie } from "~/nullserie.js";

const ZAHLUNG: Record<string, string> = {
  anlauf: "https://buy.stripe.com/dRm00i7lcbuFdJy5vR8ww02",
  normalbetrieb: "https://buy.stripe.com/14A6oG6h86aldJy5vR8ww03",
  volllast: "https://buy.stripe.com/28E00ifRIaqB8pe8I38ww04",
};

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  if (!istNullserie(url.host) || url.pathname.replace(/\/$/, "") !== "/anmeldung") {
    return;
  }
  const zahlung = ZAHLUNG[stufen[aktiveStufe()]?.key];
  if (zahlung) {
    setResponseHeader(event, "Cache-Control", "no-store");
    return sendRedirect(event, zahlung, 302);
  }
});
