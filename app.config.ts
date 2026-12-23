// Was Eskalation Frankfurt anders macht als die Defaults im Competitions-Layer
// (layers/dev-competitions/app.config.ts bzw. github:steffkes/competitions-layer).
export default defineAppConfig({
  competition: {
    // Desktop: Bild oben anschlagen, damit der Läufer etwa mittig steht und Logo/Datum nichts verdecken.
    // Mobil: etwas oberhalb der Mitte, damit die Handläufe oben im Bild bleiben (Hero dort nur 40 % hoch)
    hero: {
      position: { mobil: "50% 35%", desktop: "50% 0%" },
    },

    // Hauptseite; die Nullserie bringt ihre eigene Navigation mit (layouts/default.vue)
    navigation: [{ to: "/", toEn: "/en", label: "Startseite", labelEn: "Home" }],

    bedingungen: {
      g26OhnePA: true,
      musik: false,
      // Kaltstart-Bucher:innen haben für den Ausfall ihr Geld zurück zugesagt bekommen
      ausfallOhneErstattung: false,
    },

    og: {
      imageAlt:
        "Blick von oben auf die lange, leere Rolltreppe im MyZeil in Frankfurt, ganz unten ein Feuerwehrmann in Einsatzkleidung. Unten links das Logo von Eskalation Frankfurt, rechts das Datum: Samstag, 27. Februar 2027",
    },

    partners: [
      {
        name: "MyZeil Frankfurt",
        url: "//www.myzeil.de",
        logo: "/partner/myzeil.svg",
      },
      {
        name: "Johanniter",
        url: "//www.johanniter.de",
        logo: "/partner/johanniter.svg",
        size: "is-5-tablet is-8-mobile",
      },
    ],
  },
});
