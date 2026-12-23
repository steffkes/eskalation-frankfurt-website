<script setup>
// English version of pages/nullserie/anmeldung.vue (landing page of the campaign mail).
// The button points to /anmelden (server/middleware/anmeldung.ts → Stripe).
definePageMeta({ sprachen: { de: "/anmeldung", en: "/en/sign-up" } });

const titel = "Sign up · Eskalation Frankfurt · Pilot Run";
const text =
  "The stair race for firefighters against the escalator – 27 February 2027 at MyZeil, Frankfurt. What to expect and how to sign up.";

useSeoMeta({
  title: "Sign up",
  robots: "noindex, nofollow",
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
      <div class="content">
        <p class="is-size-4 has-text-weight-bold mb-3">
          You against the escalator.
        </p>

        <p class="is-size-5">
          Eskalation is a stair race for firefighters. The stairs are an
          escalator at MyZeil Frankfurt. First it stands still, then it comes
          at you. You run in full protective gear, with the SCBA on your back.
        </p>

        <p class="is-size-5 has-text-weight-bold">
          Your goal: reach the top. Its goal: take you back down.
        </p>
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

      <h2 class="title is-4 mt-6">Two rounds against the escalator</h2>

      <AblaufLeiste class="mb-4" />

      <div class="content">
        <p>
          <strong>You run solo, not as a team.</strong> First up the escalator
          while it stands still, against the clock. Your time decides when it's
          your turn in the Acceptance Run. Then it comes at you. Shutdown is at
          a fixed time, not once everyone has run.
        </p>
      </div>

      <TreppenFakten class="mb-4" />

      <div class="content">
        <p class="is-size-5 has-text-weight-bold">
          If it's too strong, you're too weak.
        </p>
      </div>

      <h2 class="title is-4 mt-6">The Pilot Run</h2>

      <div class="content">
        <p>
          27 February is the first edition. Real times, real results, real
          winners. But not finished yet:
          <strong>expect some bumps.</strong> What we learn here sets the start
          intervals, procedures and cut-offs for the series.
        </p>
        <p>
          <strong
            >You can run if you've already started at one of our
            races.</strong
          >{{ " " }}
          <NuxtLink to="/en/participants/invitation" class="gold-link"
            >Who's invited →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">What you need</h2>

      <div class="content">
        <ul>
          <li>
            Full personal protective equipment, the SCBA on your back, no
            mask.
          </li>
          <li>
            <strong>Valid G 26.3 – or no start.</strong> Not from Germany? Then
            your country's equivalent.
          </li>
        </ul>
        <p>
          <NuxtLink to="/en/race/rules" class="has-text-weight-bold gold-link"
            >Rules and scoring →</NuxtLink
          >
          <br />
          <NuxtLink
            to="/en/race/conditions"
            class="has-text-weight-bold gold-link"
            >Gear, disqualification, liability →</NuxtLink
          >
        </p>
      </div>

      <Startgebuehr class="mt-6" />

      <p class="is-size-5 has-text-weight-bold mt-6">
        Step on. Or the escalator sends you back. 🦾
      </p>
    </div>
  </section>
</template>
