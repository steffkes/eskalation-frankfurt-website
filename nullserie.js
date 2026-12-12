// Die Nullserie läuft nur unter nullserie.eskalation-frankfurt.de
// (lokal: Port 7400 – 0 wie Null –, die Hauptseite auf 7401). Eine App, zwei Adressen.
export const NULLSERIE_PORT = "7400";

export function istNullserie(host = "") {
  return host.startsWith("nullserie.") || host.endsWith(":" + NULLSERIE_PORT);
}

// Adresse der Nullserie, ausgehend von einer URL der Hauptseite
export function nullserieOrigin(url) {
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
    return `${url.protocol}//${url.hostname}:${NULLSERIE_PORT}`;
  }
  return `${url.protocol}//nullserie.${url.hostname.replace(/^www\./, "")}`;
}

// alte Pfade auf der Hauptseite → Pfad auf der Subdomain (null = kein Nullserie-Pfad)
export function nullseriePfad(pfad) {
  const p = pfad.replace(/\/+$/, "") || "/";
  if (p === "/en/pilot-run") return "/en";
  if (p === "/nullserie") return "/";
  if (p.startsWith("/nullserie/")) return p.slice("/nullserie".length);
  return null;
}
