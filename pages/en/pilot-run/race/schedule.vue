<script setup>
// English version of pages/nullserie/wettkampf/zeitplan.vue
definePageMeta({ sprachen: { de: "/wettkampf/zeitplan", en: "/en/race/schedule" } });

const titel = "Eskalation Frankfurt · Pilot Run · Schedule";
const text =
  "Saturday, 27 February 2027 at MyZeil, Frankfurt: bib pick-up from 8:30, Calibration from 10:00, Shutdown at 14:00, award ceremony at 14:30 (provisional).";

useSeoMeta({
  title: "Schedule",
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
      <PageIntro title="Schedule">
        <p>
          Saturday, 27 February 2027 at MyZeil. The times are provisional –
          expect things to shift a little.
        </p>
      </PageIntro>

      <ul class="ablauf-liste mb-6">
        <li>
          <span class="zeit">08:30–09:30</span>
          <span>
            <strong>Bib pick-up.</strong> Before the start, we take a look at
            your gear.
          </span>
        </li>
        <li>
          <span class="zeit">10:00–10:45</span>
          <span>
            <strong>1. Calibration.</strong> Everyone runs up the escalator
            while it stands still. Your time sets your start position in the
            Acceptance Run.
          </span>
        </li>
        <li>
          <span class="zeit">then</span>
          <span>
            <strong>2. Acceptance Run.</strong> The escalator comes at you. The
            fastest from the Calibration start first, women and men taking
            turns. Everyone runs alone, nobody against each other.
          </span>
        </li>
        <li>
          <span class="zeit">14:00</span>
          <span>
            <strong>Shutdown.</strong> After that, nobody starts the Acceptance
            Run – even if not everyone has had their turn.
          </span>
        </li>
        <li>
          <span class="zeit">14:30</span>
          <span
            ><strong>Award ceremony.</strong> Places 1 to 3 of the Acceptance
            Run.</span
          >
        </li>
      </ul>

      <h2 class="title is-4">The rhythm</h2>

      <div class="content">
        <p>
          The escalator isn't ours alone. We take turns with regular
          operations:
          <strong>15 minutes us, 15 minutes shoppers.</strong>
          In between, the escalator is cleared and switched over.
        </p>
      </div>

      <TaktLeiste class="mb-5" />

      <h2 class="title is-4 mt-6">No start slots</h2>

      <div class="content">
        <p>
          You don't pick a start time. The Calibration runs right at the
          beginning, in the first two slots from 10:00 to 10:45. Everyone runs
          then. Within that window we can shift the order a little, nothing
          more.
        </p>
        <p>
          After that, your Calibration time decides when it's your turn in the
          Acceptance Run. Whether you get a turn at all depends on how many
          faster runners go before you. Shutdown is at 14:00.
        </p>
        <p>
          <strong>For you, that means:</strong> pick up your bib by 09:30 and
          plan your day until Shutdown.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Start interval in the Calibration</h2>

      <div class="content">
        <p>
          You run on your own, but probably not alone on the escalator. The
          next runner starts once a fixed time is up – or once you pass a
          marker. It sits at half or three-quarter height.
          <span class="tag is-warning is-light">to be decided</span>
        </p>
        <p>
          In the Acceptance Run, on the other hand, there's only ever one
          person on the escalator.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Still open</h2>

      <div class="content">
        <ul>
          <li>Start interval in the Calibration</li>
          <li>The cut-offs</li>
        </ul>

        <p>
          That's how the Pilot Run works: you bring flexibility. We bring an
          escalator like there's never been one before.
        </p>

        <p>
          <NuxtLink to="/en/race/rules" class="has-text-weight-bold gold-link"
            >How it's run and scored →</NuxtLink
          >
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ablauf-liste {
  border-top: 3px solid #dab15e;
  border-bottom: 3px solid #dab15e;
}

.ablauf-liste li {
  display: grid;
  grid-template-columns: 7.5rem 1fr;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.6rem 0.25rem;
}

.ablauf-liste li + li {
  border-top: 1px solid var(--bulma-border-weak);
}

.zeit {
  font-weight: 800;
  white-space: nowrap;
  color: #8c6a22;
}

@media (prefers-color-scheme: dark) {
  .zeit {
    color: #dab15e;
  }
}


</style>
