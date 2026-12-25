<script setup>
definePageMeta({ sprachen: { de: "/", en: "/en" } });
const { event } = await useEvent();
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="content">
        <p class="is-size-4 has-text-weight-bold mb-3">
          Rauf, während sie runterfährt.
        </p>

        <p class="is-size-5">
          Der Treppenlauf für Feuerwehrleute gegen die Rolltreppe – am 27. Februar
          2027 auf der langen Rolltreppe im MyZeil in Frankfurt, unter der
          gläsernen Kuppel.
        </p>

        <p>
          Hochhäuser, Skiflugschanzen, Aussichtstürme – alles schon gelaufen.
          Aber eine Treppe, die dir entgegenkommt? Das gab's in Deutschland noch
          nie.
        </p>
      </div>

      <TreppenFakten class="mb-5" />

      <div class="hinweis mb-5">
        <p class="hinweis-titel">2027: nur auf Einladung</p>
        <p>
          Die erste Ausgabe ist die <strong>Nullserie</strong>. So heißen in
          der Industrie die ersten Stücke vom Band, bevor in Serie gefertigt
          wird. Dabei sein kann nur, wer eingeladen ist.
        </p>
        <p class="mb-0">
          <strong>Ab 2028 ist die Treppe offen für alle.</strong>
        </p>
      </div>

      <p class="mb-6">
        <a href="#mitmachen" class="button is-medium is-fullwidth cta mitlaufen">
          Ich will mitlaufen!
        </a>
      </p>

      <h2 class="title is-4">Das ist die Strecke</h2>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/myzeil/ganze-strecke.jpg"
                :breite="750"
                alt="Blick vom Ziel die ganze Rolltreppe hinunter"
                class="has-radius-normal"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              Die ganze Strecke, vom Ziel aus. Kein Absatz. Keine Pause.
            </figcaption>
          </figure>
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/testlauf/treppe-leer.jpg"
                :breite="750"
                alt="Die leere Rolltreppe im MyZeil, von unten gesehen"
                class="has-radius-normal"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              Die Treppe hört nicht auf. Du schon?
            </figcaption>
          </figure>
        </div>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <h2 class="title is-4 mt-6">Zwei Runden gegen die Maschine</h2>

      <div class="content">
        <p><strong>Du läufst allein, nicht im Team.</strong></p>
        <ol>
          <li>
            <strong>Kalibrierung:</strong> Die Rolltreppe steht still – du
            läufst sie hoch wie eine normale Treppe, gegen die Uhr. Deine Zeit
            legt deinen Startplatz in der zweiten Runde fest.
          </li>
          <li>
            <strong>Abnahme:</strong> Jetzt fährt sie nach unten – und du
            läufst trotzdem rauf. Wer nach 60 Sekunden die Hälfte nicht
            geschafft hat oder stehen bleibt, gegen den hat die Treppe gewonnen.
          </li>
        </ol>

        <p class="is-size-5 has-text-weight-bold">
          Ist sie zu stark, bist du zu schwach.
        </p>

        <p>
          Gelaufen wird in kompletter Einsatzkleidung, mit Atemschutzgerät auf
          dem Rücken, aber ohne Maske. Eine gültige G 26.3 – oder das
          Gegenstück aus deinem Land – brauchen alle.
        </p>
      </div>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell image is-3by4">
            <Foto
              src="/images/testlauf/finale-von-unten.jpg"
              :breite="750"
              alt="Feuerwehrmann mit Atemschutzgerät läuft die abwärts fahrende Rolltreppe hinauf, von hinten gesehen"
              class="has-radius-normal"
              loading="lazy"
            />
          </figure>
          <figure class="cell image is-3by4">
            <Foto
              src="/images/testlauf/kurz-vorm-ziel.jpg"
              :breite="750"
              alt="Feuerwehrmann kurz vor dem oberen Ende der Rolltreppe, beide Hände am Handlauf"
              class="has-radius-normal"
              loading="lazy"
            />
          </figure>
        </div>
      </div>

      <QuoteElement name="Martin" department="BF Krefeld">
        Die Lichter anmachen, bevor die Lampen ausgehen 🤣
      </QuoteElement>
    </div>
  </section>

  <ImageSection
    url="/images/myzeil/trichter.jpg"
    url-mobil="/images/myzeil/trichter-960.jpg"
    :position="{ y: 50 }"
    :ratio="3 / 4"
  >
    <h2 class="title is-4">Wo &amp; wann</h2>

    <div class="content">
      <p>
        <strong>MyZeil, Zeil 106, Frankfurt am Main.</strong> Die lange
        Rolltreppe unter dem gläsernen Trichter, mitten auf Frankfurts
        Einkaufsmeile – Publikum auf allen Etagen inklusive.
      </p>

      <p>
        <strong>Samstag, 27. Februar 2027</strong> – die Nullserie, nur auf
        Einladung. Ab 2028 für alle.
      </p>
    </div>

    <div class="fixed-grid has-2-cols mb-5">
      <div class="grid">
        <figure class="cell image is-square">
          <Foto
            src="/images/myzeil/rolltreppe-lang.jpg"
            :breite="1600"
            alt="Die Rolltreppe zieht sich quer durch das Atrium"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
        <figure class="cell image is-square">
          <Foto
            src="/images/myzeil/skyline.jpg"
            :breite="900"
            alt="Blick über Frankfurt auf die Skyline"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
      </div>
    </div>

    <QuoteElement name="Manuel" department="BwF Laupheim">
      Das ist mal ne wilde Sache 🦾
    </QuoteElement>

    <h2 id="mitmachen" class="title is-4 mt-6">Sei dabei</h2>

    <div class="content">
      <p>
        <strong>Du hast eine Einladung zur Nullserie?</strong> Die Anmeldung
        läuft. Den Link findest du in deiner Einladung.
      </p>
      <p>
        <strong>Noch nicht?</strong> Trag dich trotzdem ein: Wir melden uns,
        wenn Eskalation Essen losgeht – und spätestens, wenn die Treppe in
        Frankfurt 2028 allen entgegenfährt. Deine Daten nutzen wir nur dafür ツ
      </p>

      <InterestForm />

      <p class="has-text-grey is-size-7 mt-5">
        <strong class="has-text-grey">Inspiration:</strong> In Budapest wird
        schon gegen die Rolltreppe gelaufen, siehe
        <a href="https://www.instagram.com/p/DY1t5xMC8JE/" target="_blank"
          >Instagram-Beitrag von Jánosa Bence</a
        >. Danke an Fabian für den Tipp!
      </p>
    </div>
  </ImageSection>
</template>

<style scoped>
.cta {
  background: var(--akzent);
  border-color: var(--akzent);
  color: #09090b;
  font-weight: 700;
}

.cta:hover {
  background: var(--akzent-hover);
  color: #09090b;
}

/* am Desktop so breit wie der Text, mobil über die ganze Breite */
@media screen and (min-width: 1024px) {
  .mitlaufen {
    display: inline-flex;
    width: auto;
    padding-inline: 3em;
  }
}

/* Bulma kennt kein object-fit: ohne würden die Fotos in den Seitenverhältnis-Boxen verzerrt */
.image img {
  object-fit: cover;
}

.hinweis {
  border: 3px solid var(--akzent);
  border-radius: 6px;
  padding: 1rem 1.25rem;
}

.hinweis p + p {
  margin-top: 0.5rem;
}

.hinweis-titel {
  font-size: 1.25rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
}

#mitmachen {
  scroll-margin-top: 1rem;
}
</style>
