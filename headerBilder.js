// Header-Bilder (Stefan, 25.12.2026): jeden Tag ein anderes, für alle gleich, nie zweimal
// hintereinander dasselbe. Alle aus eskalation-frankfurt-bild-videomaterial, nur Fotos in voller
// Auflösung (Standbilder aus den WhatsApp-Videos sind zu unscharf, Stefan 31.12.2026); lange Seite 2000 px.
// position: Bildausschnitt mobil (Hero quer, 40 % hoch) und am Desktop (hohe Bild-Spalte).
// mobil geprüft bei echter Handy-Höhe (ca. 412 × 240 px Hero): Person oberhalb von Logo/Datum
export const headerBilder = [
  { image: "/images/hero.jpg", position: { mobil: "50% 35%", desktop: "50% 0%" } }, // bisheriges Titelbild
  { image: "/images/header/maskottchen.jpg", position: { mobil: "50% 30%", desktop: "50% 55%" } }, // 10.00.48 (1), oben beschnitten: nur eine Person
  { image: "/images/header/oben-angekommen.jpg", position: { mobil: "50% 45%", desktop: "50% 55%" } }, // 10.18.10
  { image: "/images/header/von-oben.jpg", position: { mobil: "50% 55%", desktop: "50% 55%" } }, // 10.18.09
  { image: "/images/header/aufstieg-fern.jpg", position: { mobil: "50% 70%", desktop: "50% 60%" } }, // 10.18.10 (1)
  { image: "/images/header/maskottchen-mitte.jpg", position: { mobil: "50% 70%", desktop: "50% 55%" } }, // 10.00.48
  { image: "/images/header/von-oben-weit.jpg", position: { mobil: "50% 60%", desktop: "50% 55%" } }, // 10.00.47
];

// Tag als "2026-12-25" in deutscher Zeit (der Server läuft in UTC)
export const heuteInBerlin = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" });

// fester Zufall je Tag; ist es dasselbe Bild wie gestern, das nächste
export function bildDesTages(datum) {
  const tag = Math.floor(Date.parse(`${datum}T00:00:00Z`) / 864e5);
  const zufall = (n) => {
    let x = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b);
    x ^= x >>> 13;
    x = Math.imul(x, 0xc2b2ae35);
    return ((x ^ (x >>> 16)) >>> 0) % headerBilder.length;
  };
  const i = zufall(tag);
  return i === zufall(tag - 1) ? (i + 1) % headerBilder.length : i;
}
