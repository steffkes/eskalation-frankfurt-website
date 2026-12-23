// Die Nullserie läuft nur unter nullserie.eskalation-frankfurt.de
// (lokal: Port 7400 – 0 wie Null –, die Hauptseite auf 7401). Eine App, zwei Adressen.
export const NULLSERIE_PORT = "7400";

export function istNullserie(host = "") {
  return host.startsWith("nullserie.") || host.endsWith(":" + NULLSERIE_PORT);
}

// Adresse der Nullserie, ausgehend von einer URL der Hauptseite
export function nullserieOrigin(url) {
  // lokal (localhost oder IP/Name des Macs im WLAN, immer mit Port): Nullserie auf 7400
  if (url.port || url.hostname === "localhost" || url.hostname === "127.0.0.1") {
    return `${url.protocol}//${url.hostname}:${NULLSERIE_PORT}`;
  }
  return `${url.protocol}//nullserie.${url.hostname.replace(/^www\./, "")}`;
}

// Seiten-Pfad → Pfad auf der Subdomain (null = kein Nullserie-Pfad).
// Gilt für die Routen (pages/nullserie/… → /…) und für alte Links auf der Hauptseite.
export function nullseriePfad(pfad) {
  const p = pfad.replace(/\/+$/, "") || "/";
  // englische Fassung: pages/en/pilot-run/… → /en/…
  if (p === "/en/pilot-run") return "/en";
  if (p.startsWith("/en/pilot-run/")) return "/en" + p.slice("/en/pilot-run".length);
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
// labelEn/toEn: Beschriftung und Ziel auf den englischen Seiten (/en/…)
export const navigation = [
  { to: "/", toEn: "/en", label: "Nullserie", labelEn: "Pilot Run" },
  {
    label: "Wettkampf",
    labelEn: "Race",
    children: [
      { to: "/wettkampf/zeitplan", toEn: "/en/race/schedule", label: "Zeitplan", labelEn: "Schedule" },
      { to: "/wettkampf/tickets", toEn: "/en/race/entry-fee", label: "Startgebühr", labelEn: "Entry fee" },
      { to: "/wettkampf/regeln", toEn: "/en/race/rules", label: "Regeln & Wertung", labelEn: "Rules & scoring" },
      { to: "/wettkampf/bedingungen", toEn: "/en/race/conditions", label: "Bedingungen", labelEn: "Conditions" },
      { to: "/wettkampf/impressionen", toEn: "/en/race/impressions", label: "Impressionen", labelEn: "Impressions" },
    ],
  },
  {
    label: "Teilnehmende",
    labelEn: "Participants",
    children: [
      { to: "/teilnehmende/einladung", toEn: "/en/participants/invitation", label: "Einladung", labelEn: "Invitation" },
      { to: "/teilnehmende/anfahrt", toEn: "/en/participants/getting-there", label: "Anfahrt", labelEn: "Getting there" },
    ],
  },
];
