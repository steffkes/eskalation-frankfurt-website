// Sitemap je Adresse: die Hauptseite listet nur ihre Seiten, die Nullserie die
// Seiten aus ihrer Navigation (dieselbe Liste, die das Menü zeigt). Die Hauptseite
// verlinkt nie zur Nullserie, also auch nicht in ihrer Sitemap.
import { istNullserie, navigation } from "~/nullserie.js";

// /impressum fehlt bewusst: leitet zu gelungen.es weiter
const HAUPTSEITE = ["/", "/en"];

const NULLSERIE = navigation.flatMap((punkt) =>
  (punkt.children ?? [punkt]).flatMap((p) => [p.to, p.toEn].filter(Boolean)),
);

export default defineEventHandler((event) => {
  // wie useRequestURL: hinter Vercel kommen Host und https über X-Forwarded-*
  const url = getRequestURL(event, { xForwardedHost: true, xForwardedProto: true });
  const pfade = istNullserie(url.host) ? NULLSERIE : HAUPTSEITE;

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...pfade.map((pfad) => `  <url><loc>${url.origin}${pfad}</loc></url>`),
    "</urlset>",
    "",
  ].join("\n");
});
