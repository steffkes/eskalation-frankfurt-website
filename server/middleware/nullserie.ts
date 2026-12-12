// Alte Links auf der Hauptseite (/nullserie/…, /en/pilot-run) zur Subdomain weiterleiten,
// damit verschickte Einladungen weiter funktionieren. Inhalte gibt es nur dort.
import { istNullserie, nullserieOrigin, nullseriePfad } from "~/nullserie.js";

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  if (istNullserie(url.host)) return;
  const ziel = nullseriePfad(url.pathname);
  if (ziel === null) return;
  return sendRedirect(event, nullserieOrigin(url) + ziel + url.search, 301);
});
