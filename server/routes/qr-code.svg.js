import qrcode from "qrcode";
import { event } from "@/event.js";
import { istNullserie } from "@/nullserie.js";

// QR-Code zur Startseite der jeweiligen Adresse (Hauptseite oder Nullserie)
export default defineEventHandler(async (h3event) => {
  const anfrage = getRequestURL(h3event);
  const url = new URL(istNullserie(anfrage.host) ? anfrage.origin : event.url);
  url.searchParams.set("utm_source", "website");
  setResponseHeader(h3event, "Content-Type", "image/svg+xml");
  return await qrcode.toString(url.toString(), { type: "svg" });
});
