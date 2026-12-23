import type { RouterConfig } from "@nuxt/schema";
import { istNullserie, nullseriePfad, UMBENANNT } from "~/nullserie.js";

// Auf der Subdomain gibt es nur die Nullserie (pages/nullserie/… ohne /nullserie davor,
// dazu pages/en/pilot-run/… als /en/…), auf der Hauptseite alles andere.
export default <RouterConfig>{
  routes: (_routes) => {
    const aufNullserie = istNullserie(useRequestURL().host);
    const routen = _routes
      .filter((r) => (nullseriePfad(r.path) !== null) === aufNullserie)
      .map((r) => (aufNullserie ? { ...r, path: nullseriePfad(r.path)! } : r));
    if (!aufNullserie) return routen;
    // verschobene Seiten (Server leitet mit 301 um, das hier gilt für Links in der App)
    const umleitungen = Object.entries(UMBENANNT).map(([path, redirect]) => ({
      path,
      redirect,
    }));
    return [...routen, ...umleitungen];
  },
};
