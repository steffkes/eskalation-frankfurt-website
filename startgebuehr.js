// Startgebühr der Nullserie: Stufen, Fristen und Stripe Payment Links.
// Einzige Quelle für Preisliste (/nullserie), Weiterleitung zur Anmeldung
// und Verkaufszahl (/api/tickets). Die Links zum Bezahlen selbst stehen nur
// serverseitig in server/middleware/anmeldung.ts.
// bis = letzter Tag der Stufe (einschließlich), Europe/Berlin.
// labelEn/textEn: dasselbe auf den englischen Seiten (/en/…).
export const stufen = [
  {
    key: "kaltstart",
    preis: "35 €",
    label: "Kaltstart",
    text: "ausverkauft",
    labelEn: "Cold Start",
    textEn: "sold out",
    ausverkauft: true,
    paymentLinks: [
      "plink_1Ud5ciCygSthEvGEn2WmNpPO", // 30 €, bis Nov 2026
      "plink_1Uh6oXCygSthEvGEMwvmCN0q", // 35 €
    ],
  },
  {
    key: "anlauf",
    preis: "45 €",
    label: "Anlauf",
    text: "bis 24.12.",
    labelEn: "Ramp-up",
    textEn: "until 24 Dec",
    bis: "2026-12-24",
    paymentLinks: ["plink_1UlVquCygSthEvGEDjqfwIxW"],
  },
  {
    key: "normalbetrieb",
    preis: "50 €",
    label: "Normalbetrieb",
    text: "bis 10.01.",
    labelEn: "Normal Operation",
    textEn: "until 10 Jan",
    bis: "2027-01-10",
    paymentLinks: ["plink_1UlVrGCygSthEvGE85i3QLem"],
  },
  {
    key: "volllast",
    preis: "55 €",
    label: "Volllast",
    text: "ab 11.01.",
    labelEn: "Full Load",
    textEn: "from 11 Jan",
    paymentLinks: ["plink_1UlW4ICygSthEvGEdGgbv8dq"],
  },
];

// Startplätze der Nullserie (Hausnummer vom MyZeil): danach ist ausgebucht
export const STARTPLAETZE = 106;

// heutiges Datum in Frankfurt als YYYY-MM-DD (vergleichbar mit `bis`).
// Welcher Tag es ist, bestimmt die Zeitzone; "sv-SE" liefert nur das
// ISO-Format. Später: Temporal.Now.plainDateISO("Europe/Berlin").toString()
export function heute() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(new Date());
}

// Index der Stufe, die heute gilt
export function aktiveStufe(tag = heute()) {
  return stufen.findIndex((s) => !s.ausverkauft && (!s.bis || tag <= s.bis));
}

// Resttage der Stufe i, heute mitgezählt; null ohne Ende (Volllast)
export function restTage(i, tag = heute()) {
  const bis = stufen[i]?.bis;
  return bis ? Math.round((Date.parse(bis) - Date.parse(tag)) / 86400000) + 1 : null;
}
