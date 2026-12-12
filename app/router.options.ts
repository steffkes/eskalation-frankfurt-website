import type { RouterConfig } from "@nuxt/schema";
import { istNullserie } from "~/nullserie.js";

// Auf der Subdomain gibt es nur die Nullserie (ohne /nullserie davor),
// auf der Hauptseite alles andere. Seitennamen → Pfad auf der Subdomain:
const NULLSERIE: Record<string, string> = {
  nullserie: "/",
  "nullserie-regeln": "/regeln",
  "nullserie-anmeldung": "/anmeldung",
  "nullserie-angemeldet": "/angemeldet",
  "en-pilot-run": "/en",
};

export default <RouterConfig>{
  routes: (_routes) => {
    const aufNullserie = istNullserie(useRequestURL().host);
    return _routes
      .filter((r) => (String(r.name) in NULLSERIE) === aufNullserie)
      .map((r) => (aufNullserie ? { ...r, path: NULLSERIE[String(r.name)] } : r));
  },
};
