// Alte Links auf der Hauptseite (/nullserie/…, /en/pilot-run/…) zur Subdomain weiterleiten,
// damit verschickte Einladungen weiter funktionieren. Inhalte gibt es nur dort.
// Auf der Subdomain: verschobene Seiten (z. B. /regeln → /wettkampf/regeln) umleiten.
import {
  istNullserie,
  nullserieOrigin,
  nullseriePfad,
  UMBENANNT,
} from "~/nullserie.js";

export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  if (istNullserie(url.host)) {
    const neu = UMBENANNT[url.pathname.replace(/\/+$/, "")];
    if (neu) return sendRedirect(event, neu + url.search, 301);
    return;
  }
  const ziel = nullseriePfad(url.pathname);
  if (ziel === null) return;
  return sendRedirect(event, nullserieOrigin(url) + ziel + url.search, 301);
});
