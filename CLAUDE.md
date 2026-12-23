# Eskalation Frankfurt – Website

Nuxt 3 + Bulma 1. Hauptseite (www) und Nullserie (Subdomain, `pages/nullserie/*`, siehe `nullserie.js`).
Dev-Server nur über Docker: `docker compose up` → 7400 Nullserie, 7401 Hauptseite. Kein npm/node auf dem Host.
Gerüst und Bausteine kommen aus dem [Competitions-Layer](https://github.com/steffkes/competitions-layer/tree/competitions-template),
lokal unter `layers/dev-competitions`, Anleitung in dessen README. Das Vorschaubild `public/og.jpg` entsteht nach den
Vorgaben dort im Abschnitt „Vorschaubild“.

## Grundregeln fürs Bauen

1. **Komponente vor Eigenbau.** Was auf mehr als einer Seite vorkommt, ist eine Komponente in `components/` –
   Unterschiede laufen über Props, nicht über kopiertes Markup. Vor neuem Markup erst die vorhandenen Komponenten lesen;
   passt etwas fast, die Komponente um eine Prop erweitern statt eine zweite Version zu bauen.
2. **Bulma vor eigenem CSS.** Wofür Bulma etwas mitbringt (columns, grid, level, tags, notification, progress,
   Abstände, Text-Helfer …), wird Bulma genommen. Eigenes CSS nur, wo Bulma nichts hat – dann `scoped` in der Komponente.
3. **Daten an einer Stelle.** Preise, Fristen und Links stehen in `startgebuehr.js`, Navigation in `nullserie.js`.
   Seiten rechnen nichts selbst nach.
4. **Texte** folgen dem Styleguide `../styleguide-kommunikation.md`.

## Komponenten

Keine zentrale Liste – die veraltet. Jede Komponente beschreibt sich selbst im Kommentar ganz oben
in der Datei: wofür sie da ist und welche Props sie nimmt. Wer eine Komponente ändert, hält diesen
Kopf mit aktuell; neue Komponenten bekommen ihn von Anfang an.

Vor neuem Markup die Köpfe aller Komponenten lesen, z.B.:

```bash
head -6 components/*.vue
```

## Mobil zuerst

90–95 % der Besuche kommen vom Handy. Jede Änderung zuerst bei 375 px Breite prüfen (und bei 320 px,
ob nichts seitlich übersteht), dann am Desktop.

## Bilder

Fotos im Inhalt über `<Foto src="/images/…/bild.jpg" :breite="…" alt="…" />` einbinden, nicht als `<img>`:
Das Handy lädt dann `bild-600.jpg` statt des Originals. Für jedes neue Foto (Original breiter als 600 px)
die kleinere Fassung anlegen, auf dem Mac z. B.:

```bash
sips --resampleWidth 600 -s formatOptions 78 bild.jpg --out bild-600.jpg
# nur bei Originalen ab 1350 px Breite zusätzlich:
sips --resampleWidth 960 -s formatOptions 78 bild.jpg --out bild-960.jpg
```

Hintergrundbilder von `ImageSection` bekommen mobil über `url-mobil` eine kleinere Fassung.
