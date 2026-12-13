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

// Seiten-Pfad → Pfad auf der Subdomain (null = kein Nullserie-Pfad).
// Gilt für die Routen (pages/nullserie/… → /…) und für alte Links auf der Hauptseite.
export function nullseriePfad(pfad) {
  const p = pfad.replace(/\/+$/, "") || "/";
  if (p === "/en/pilot-run") return "/en";
  if (p === "/nullserie") return "/";
  if (p.startsWith("/nullserie/")) return umbenannt(p.slice("/nullserie".length));
  return null;
}

// verschobene Seiten auf der Subdomain: alt → neu (301), damit verschickte Links bleiben
export const UMBENANNT = {
  "/regeln": "/wettkampf/regeln",
};

export function umbenannt(pfad) {
  return UMBENANNT[pfad] ?? pfad;
}

// Navigation auf der Subdomain (Aufbau wie wettkampf-vorlage: /wettkampf/…, /teilnehmende/…)
export const navigation = [
  { to: "/", label: "Nullserie" },
  {
    label: "Wettkampf",
    children: [
      { to: "/wettkampf/zeitplan", label: "Zeitplan" },
      { to: "/wettkampf/tickets", label: "Startgebühr" },
      { to: "/wettkampf/regeln", label: "Regeln & Wertung" },
      { to: "/wettkampf/impressionen", label: "Impressionen" },
    ],
  },
  {
    label: "Teilnehmende",
    children: [
      { to: "/teilnehmende/einladung", label: "Einladung" },
      { to: "/teilnehmende/anfahrt", label: "Anfahrt" },
    ],
  },
];
