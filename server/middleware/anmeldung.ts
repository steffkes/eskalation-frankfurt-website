// Übergangslösung, bis die Anmeldung über race result läuft:
// /anmelden auf der Nullserie-Subdomain leitet auf den Stripe Payment Link der Stufe weiter,
// die heute gilt. Die Links stehen nur hier, nie im Code für den Browser.
// Sobald race result in pages/nullserie/anmeldung.vue eingebunden ist,
// diese Datei löschen.
import { stufen, aktiveStufe, STARTPLAETZE } from "~/startgebuehr.js";
import { istNullserie } from "~/nullserie.js";
import type { H3Event } from "h3";

const ZAHLUNG: Record<string, string> = {
  anlauf: "https://buy.stripe.com/dRm00i7lcbuFdJy5vR8ww02",
  normalbetrieb: "https://buy.stripe.com/14A6oG6h86aldJy5vR8ww03",
  volllast: "https://buy.stripe.com/28E00ifRIaqB8pe8I38ww04",
};

// Aufruf von /anmelden als normaler Plausible-Pageview (taucht unter „Seiten“ auf).
// Der Browser sieht nur den Redirect, deshalb meldet der Server ihn über die
// Events API – mit IP und User-Agent der Besucher:in, damit Plausible ihn derselben
// Sitzung (und damit der Quelle, z. B. der Kampagnen-Mail) zuordnet.
// Höchstens 1,5 s warten, Fehler ignorieren: Der Redirect geht immer raus.
async function plausiblePageview(event: H3Event, url: URL) {
  const domain = url.hostname.replace(/^www\./, "");
  const referrer = getRequestHeader(event, "referer");
  const body = {
    name: "pageview",
    domain,
    url: url.href,
    referrer,
  };
  // lokal nichts senden (wie das Plausible-Plugin im Browser)
  if (url.port || domain === "localhost" || domain === "127.0.0.1") {
    console.info("[plausible] lokal, nicht gesendet:", JSON.stringify(body));
    return;
  }
  try {
    await $fetch("https://plausible.io/api/event", {
      method: "POST",
      headers: {
        "User-Agent": getRequestHeader(event, "user-agent") ?? "",
        "X-Forwarded-For": getRequestIP(event, { xForwardedFor: true }) ?? "",
        "Content-Type": "application/json",
      },
      body,
      timeout: 1500,
    });
  } catch (fehler) {
    console.warn("[plausible] Event nicht gesendet:", (fehler as Error).message);
  }
}

// Frisch gezählt statt aus dem Zwischenspeicher von /api/tickets: Hier entscheidet
// sich, ob noch jemand zahlen kann. Antwortet Stripe nicht, bleibt die Anmeldung offen.
async function ausgebucht() {
  try {
    const { count } = await verkaufteTickets(AbortSignal.timeout(3000));
    return count >= STARTPLAETZE;
  } catch (fehler) {
    console.warn("[anmeldung] Tickets nicht gezählt:", (fehler as Error).message);
    return false;
  }
}

export default defineEventHandler(async (event) => {
  const url = getRequestURL(event);
  if (!istNullserie(url.host) || url.pathname.replace(/\/$/, "") !== "/anmelden") {
    return;
  }
  const zahlung = ZAHLUNG[stufen[aktiveStufe()]?.key];
  if (zahlung) {
    setResponseHeader(event, "Cache-Control", "no-store");
    const [voll] = await Promise.all([ausgebucht(), plausiblePageview(event, url)]);
    if (voll) {
      // zurück auf die Seite, die „Ausgebucht“ zeigt
      const vonEnglisch = /^https?:\/\/[^/]+\/en(\/|$)/.test(getRequestHeader(event, "referer") ?? "");
      return sendRedirect(event, vonEnglisch ? "/en/race/entry-fee" : "/wettkampf/tickets", 302);
    }
    return sendRedirect(event, zahlung, 302);
  }
});
