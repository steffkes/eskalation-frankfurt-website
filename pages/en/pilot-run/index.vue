<script setup>
// English version of the Nullserie start page (pages/nullserie/index.vue), nullserie.eskalation-frankfurt.de/en
definePageMeta({ sprachen: { de: "/", en: "/en" } });

const titel = "Eskalation Frankfurt · Pilot Run";
const text =
  "The stair race for firefighters against the escalator – 27 February 2027 at MyZeil, Frankfurt. The first edition: real, but not finished yet. Invitation only.";

useSeoMeta({
  title: "Pilot Run",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <div class="columns is-desktop intro-reel">
        <div class="column content">
          <p class="is-size-4 has-text-weight-bold mb-3">The Pilot Run.</p>

          <p class="is-size-5">
            In industry, the pilot run is the first batch off the line before
            series production starts. Real, but not finished yet.
          </p>

          <p class="is-size-5 has-text-weight-bold">
            Real times. Real results. Real winners.<br />
            And an escalator that won't wait for you.
          </p>

          <p>
            The Pilot Run is a real race – full size, full procedure, just like
            it's meant to be later. But it's the first of its kind.
          </p>
          <p>
            <strong>Expect some bumps.</strong> Start times will shift. Rules
            will be fine-tuned on site. Not every step works the first time.
          </p>

          <p>
            That's what it's for: teething problems should show up now – not
            once we're in series production. What we learn here sets the start
            intervals, procedures and cut-offs for the series.
          </p>
        </div>

        <div class="column is-narrow">
          <InstagramEmbed
            url="https://www.instagram.com/reel/DgNxVs3NIkp/"
            vorschau="/images/testlauf/reel-vorschau.jpg"
            englisch
          />
        </div>
      </div>

      <FaktenLeiste
        class="mb-2"
        :fakten="[
          { heading: 'Saturday', title: '27 Feb', sub: '2027' },
          { heading: 'Time', title: '10–14', sub: 'planned' },
          { heading: 'Frankfurt', title: 'MyZeil' },
        ]"
      />
      <p class="mb-5">
        MyZeil is open as usual that day. Whoever comes to cheer you on can go
        shopping before or after.
      </p>

      <h2 class="title is-4">Invitation only</h2>

      <div class="content">
        <p>
          You can run if you've already started at one of our races.
          <strong
            >Before the escalator comes at everyone else, it comes at
            you.</strong
          >
        </p>
        <p>
          <NuxtLink
            to="/en/participants/invitation"
            class="has-text-weight-bold gold-link"
            >Who's invited – and the waiting list →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Two rounds against the escalator</h2>

      <AblaufLeiste class="mb-4" />

      <div class="content">
        <p>
          <strong>You run solo, not as a team.</strong> First up the escalator
          while it stands still, against the clock. Your time decides when it's
          your turn in the Acceptance Run. Then it comes at you. Shutdown is at
          a fixed time, not once everyone has run.
          <strong
            >Your goal: reach the top. Its goal: take you back down.</strong
          >
        </p>
        <p class="is-size-5 has-text-weight-bold">
          If it's too strong, you're too weak.
        </p>
        <p>
          <NuxtLink to="/en/race/rules" class="has-text-weight-bold gold-link"
            >Rules and scoring →</NuxtLink
          >
        </p>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <Startgebuehr class="mt-6" />

      <p class="is-size-5 has-text-weight-bold mt-6">
        Step on. Or the escalator sends you back. 🦾
      </p>
    </div>
  </section>
</template>

<style scoped>
/* Instagram braucht 326 px; mobil steht der Beitrag unter dem Text, dort nicht erzwingen */
@media screen and (min-width: 1024px) {
  .intro-reel .is-narrow {
    min-width: 326px;
  }
}
/* bis 1599 px: neben dem Reel bliebe dem Text nur ein schmaler Streifen
   (ab 1408 px auch wegen der größeren Grundschrift), daher Reel unter dem Text wie mobil */
@media screen and (max-width: 1599px) {
  .intro-reel {
    display: block;
  }
}
</style>
