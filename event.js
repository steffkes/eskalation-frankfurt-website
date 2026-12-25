import { stufen } from "./startgebuehr.js";

// Startgebühr-Stufen als schema.org-Offers (Preise/Fristen nur in startgebuehr.js)
const offers = stufen.map((stufe, i) => {
  const vorher = stufen[i - 1]?.bis;
  const ab = stufe.ab ?? (vorher && new Date(Date.parse(vorher) + 86400000).toISOString().slice(0, 10));
  return {
    "@type": "Offer",
    name: stufe.label,
    price: parseInt(stufe.preis, 10),
    priceCurrency: "EUR",
    url: "https://nullserie.eskalation-frankfurt.de/wettkampf/tickets",
    availability: stufe.ausverkauft ? "https://schema.org/SoldOut" : "https://schema.org/InStock",
    // ab `ab` bzw. dem Tag nach dem Ende der vorigen Stufe, bis einschließlich `bis`
    ...(ab && { validFrom: ab }),
    ...(stufe.bis && { validThrough: stufe.bis }),
  };
});

// schema.org data, also rendered as JSON-LD on every page
export const event = {
  "@context": "https://schema.org",
  "@type": "SportsEvent",
  url: "https://eskalation-frankfurt.de",
  name: "Eskalation Frankfurt",
  startDate: "2027-02-27",
  endDate: "2027-02-27",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  description:
    "Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe: rauf, während sie runterfährt. Erste Ausgabe am Samstag, 27. Februar 2027 im MyZeil in Frankfurt am Main – nur auf Einladung, ab 2028 für alle.",
  location: {
    "@type": "Place",
    name: "MyZeil",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Zeil 106",
      postalCode: "60313",
      addressLocality: "Frankfurt am Main",
      addressCountry: "DE",
    },
  },
  organizer: {
    "@type": "Person",
    name: "Stefan Matheis",
    url: "https://eskalation-frankfurt.de",
    email: "mailto:stefan.matheis@eskalation-frankfurt.de",
    telephone: "+49 160 970 48 114",
  },
  performer: {
    "@type": "PerformingGroup",
    name: "Feuerwehrleute",
  },
  offers,
};

// description in English for the pages under /en (share text), not part of the schema.org data
export const descriptionEn =
  "The stair race for firefighters against the escalator: up, while it's going down. First edition on Saturday, 27 February 2027 at MyZeil in Frankfurt am Main – invitation only, open to everyone from 2028.";

// shown below the event name, not part of the schema.org data
export const subline = "Rise Against the Machine";
