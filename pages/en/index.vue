<script setup>
// English version of pages/index.vue (main site), eskalation-frankfurt.de/en
definePageMeta({ sprachen: { de: "/", en: "/en" } });

const { descriptionEn } = await useEvent();
useSeoMeta({
  description: descriptionEn,
  ogDescription: descriptionEn,
  twitterDescription: descriptionEn,
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="content">
        <p class="is-size-4 has-text-weight-bold mb-3">
          Up, while it's going down.
        </p>

        <p class="is-size-5">
          The stair race for firefighters against the escalator – on 27
          February 2027 on the long escalator at MyZeil in Frankfurt, under the
          glass dome.
        </p>

        <p>
          Skyscrapers, ski-flying hills, observation towers – all been run.
          But stairs that come at you? That's never been done in Germany.
        </p>
      </div>

      <TreppenFakten class="mb-5" />

      <div class="hinweis mb-5">
        <p class="hinweis-titel">2027: invitation only</p>
        <p>
          The first edition is the <strong>Pilot Run</strong>. In industry,
          that's the first batch off the line before series production starts.
          Only those who are invited can take part.
        </p>
        <p class="mb-0">
          <strong>From 2028, the escalator is open to everyone.</strong>
        </p>
      </div>

      <p class="mb-6">
        <a href="#mitmachen" class="button is-medium is-fullwidth cta mitlaufen">
          I want to run!
        </a>
      </p>

      <h2 class="title is-4">This is the course</h2>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/myzeil/ganze-strecke.jpg"
                :breite="750"
                alt="View from the finish all the way down the escalator"
                class="has-radius-normal"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              The whole course, seen from the finish. No landing. No break.
            </figcaption>
          </figure>
          <figure class="cell">
            <div class="image is-3by4">
              <Foto
                src="/images/testlauf/treppe-leer.jpg"
                :breite="750"
                alt="The empty escalator at MyZeil, seen from below"
                class="has-radius-normal"
                loading="lazy"
              />
            </div>
            <figcaption class="has-text-grey-dark is-size-7 mt-1">
              The stairs never end. Will you?
            </figcaption>
          </figure>
        </div>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <h2 class="title is-4 mt-6">Two rounds against the machine</h2>

      <div class="content">
        <p><strong>You run solo, not as a team.</strong></p>
        <ol>
          <li>
            <strong>Calibration:</strong> The escalator stands still – you run
            up it like normal stairs, against the clock. Your time sets your
            start position in the second round.
          </li>
          <li>
            <strong>Acceptance Run:</strong> Now it runs down – and you run up
            anyway. If you haven't made it halfway after 60 seconds, or you
            stop, the escalator has won.
          </li>
        </ol>

        <p class="is-size-5 has-text-weight-bold">
          If it's too strong, you're too weak.
        </p>

        <p>
          You run in full turnout gear, with the SCBA on your back, but no
          mask. Everyone needs a valid G 26.3 – or your country's equivalent.
        </p>
      </div>

      <div class="fixed-grid has-2-cols mb-5">
        <div class="grid">
          <figure class="cell image is-3by4">
            <Foto
              src="/images/testlauf/finale-von-unten.jpg"
              :breite="750"
              alt="Firefighter with SCBA running up the descending escalator, seen from behind"
              class="has-radius-normal"
              loading="lazy"
            />
          </figure>
          <figure class="cell image is-3by4">
            <Foto
              src="/images/testlauf/kurz-vorm-ziel.jpg"
              :breite="750"
              alt="Firefighter just before the top of the escalator, both hands on the handrail"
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
    <h2 class="title is-4">Where &amp; when</h2>

    <div class="content">
      <p>
        <strong>MyZeil, Zeil 106, Frankfurt am Main.</strong> The long
        escalator under the glass funnel, right on Frankfurt's main shopping
        street – with spectators on every floor.
      </p>

      <p>
        <strong>Saturday, 27 February 2027</strong> – the Pilot Run,
        invitation only. Open to everyone from 2028.
      </p>
    </div>

    <div class="fixed-grid has-2-cols mb-5">
      <div class="grid">
        <figure class="cell image is-square">
          <Foto
            src="/images/myzeil/rolltreppe-lang.jpg"
            :breite="1600"
            alt="The escalator stretches right across the atrium"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
        <figure class="cell image is-square">
          <Foto
            src="/images/myzeil/skyline.jpg"
            :breite="900"
            alt="View across Frankfurt to the skyline"
            class="has-radius-normal"
            loading="lazy"
          />
        </figure>
      </div>
    </div>

    <QuoteElement name="Manuel" department="BwF Laupheim">
      Das ist mal ne wilde Sache 🦾
    </QuoteElement>

    <h2 id="mitmachen" class="title is-4 mt-6">Be there</h2>

    <div class="content">
      <p>
        <strong>Got an invitation to the Pilot Run?</strong> Sign-up is open.
        You'll find the link in your invitation.
      </p>
      <p>
        <strong>Not yet?</strong> Sign up anyway: we'll get in touch when
        Eskalation Essen kicks off – and at the latest when the escalator in
        Frankfurt comes at everyone in 2028. We only use your details for
        that ツ
      </p>

      <InterestForm />

      <p class="has-text-grey is-size-7 mt-5">
        <strong class="has-text-grey">Inspiration:</strong> In Budapest,
        people already race against the escalator, see
        <a href="https://www.instagram.com/p/DY1t5xMC8JE/" target="_blank"
          >Instagram post by Jánosa Bence</a
        >. Thanks to Fabian for the tip!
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
