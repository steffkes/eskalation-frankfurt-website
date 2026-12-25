<script setup>
// English version of pages/nullserie/wettkampf/regeln.vue
definePageMeta({ sprachen: { de: "/wettkampf/regeln", en: "/en/race/rules" } });

const titel = "Eskalation · Rules & scoring";
const text =
  "How Eskalation is run and scored: Calibration on the stationary escalator, Acceptance Run against the moving escalator, Shutdown at a fixed time.";

useSeoMeta({
  title: "Rules & scoring",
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
      <PageIntro title="Rules & scoring">
        <p>
          Two runs, two rankings, one Shutdown. You run solo, not as a team.
          This applies to every edition of Eskalation – from the Pilot Run to
          series production.
        </p>
      </PageIntro>

      <AblaufLeiste class="mb-6" />

      <h2 class="title is-4">What's different here</h2>

      <div class="content">
        <ul>
          <li>
            <strong>Two runs instead of one.</strong> First the escalator stands
            still, then it comes at you.
          </li>
          <li>
            <strong>G 26.3 for everyone.</strong> We only run without breathing
            air. At other races, you wouldn't need it then. At Eskalation you
            always do: an escalator coming at you takes you to the limit.
          </li>
          <li>
            <strong>Shutdown.</strong> It ends at a fixed time, not once
            everyone has run.
          </li>
          <li>
            <strong>No music.</strong> Anywhere on the escalator, in both runs.
          </li>
        </ul>
        <p>
          Everything else is the same as at our other races: gear,
          disqualification, liability.
          <NuxtLink
            to="/en/race/conditions"
            class="has-text-weight-bold gold-link"
            >General conditions →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">1. Calibration</h2>

      <div class="content">
        <p>
          Everyone runs. One by one, against the clock, up the stationary
          escalator.
          <strong
            >Your time sets your start position in the Acceptance Run.</strong
          >
        </p>
        <ul>
          <li>
            <strong>Cut-off:</strong> If you haven't reached the top after
            <strong>2 minutes</strong>, you don't get a valid time.
          </li>
          <li>
            Without a valid Calibration time, there's no start in the Acceptance
            Run.
          </li>
        </ul>

        <p class="mb-2"><strong>Stand on the right, walk on the left</strong></p>
        <p>
          In the Calibration, there can be several people on the escalator.
          What applies on every escalator applies here: faster runners pass on
          the left. If you're being passed, move over to the right and keep the left clear.
        </p>
      </div>

      <h2 class="title is-4 mt-6">2. Acceptance Run</h2>

      <div class="content">
        <p>
          Now it's coming at you. Only one person on the escalator at a time.
        </p>
      </div>

      <TreppenFakten class="mb-5" />

      <div class="content">
        <p>
          Women and men each have a start list, sorted by Calibration time.
          <strong
            >Starts alternate between both lists, fastest first:</strong
          >
          fastest woman, fastest man, second-fastest woman, second-fastest man
          – and so on. Once one list is done, the other continues on its own.
        </p>
        <p>
          <strong>You don't race each other.</strong> No knockout, no
          head-to-head. Everyone runs alone against the escalator and the
          clock. Alternating only sets the order.
        </p>
        <p>
          Same Calibration time? Then the lower bib number starts first.
        </p>

        <p class="mb-2"><strong>When the escalator wins</strong></p>
        <ul>
          <li>
            If you haven't reached the halfway point after
            <strong>60 seconds</strong>.
          </li>
          <li>
            If you stop, you get counted out: after
            <strong>five seconds without visible progress</strong>, your run is
            over.
          </li>
        </ul>
        <p>
          <strong>The escalator never stops.</strong> If you're out or give
          up: stand still, hold on to the handrail, ride along.
        </p>

        <p class="mb-2"><strong>Whatever you drop rides back without you</strong></p>
        <p>
          In the Calibration, you pick up whatever you drop and keep going. In
          the Acceptance Run, the escalator takes it back to the start by
          itself. You're disqualified all the same: you finish the way you
          started.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Shutdown</h2>

      <div class="content">
        <p>
          At a fixed time, it's over. From then on, nobody starts the
          Acceptance Run.
        </p>
        <p>
          <strong>Unlike other races:</strong> it doesn't end once everyone has
          run. The escalator is only ours until that time. If you haven't
          started by then, you don't run the Acceptance Run. At the Pilot Run,
          Shutdown is at <strong>14:00</strong>.
        </p>
        <ul>
          <li>
            <strong
              >There's no guaranteed start in the Acceptance Run.</strong
            >
            The faster your Calibration, the safer your start.
          </li>
          <li>If you haven't started by Shutdown, you're listed as DNS in the Acceptance Run.</li>
          <li>A run that started before Shutdown is run to the end and scored.</li>
        </ul>
      </div>

      <h2 class="title is-4 mt-6">Results</h2>

      <div class="content">
        <p>
          Calibration and Acceptance Run are <strong>scored separately</strong>,
          each for women and men. There's no overall ranking.
        </p>
        <p>
          Only a valid time gets you a place. Everyone else is listed below:
        </p>
        <ul class="begriffe">
          <li>
            <strong>DNF</strong> (did not finish): missed the cut-off or
            stopped the run.
          </li>
          <li>
            <strong>DNS</strong> (did not start): didn't show up, skipped the
            Acceptance Run or didn't start before Shutdown.
          </li>
          <li>
            <strong>DSQ</strong> (disqualified): the time doesn't count. If
            you're disqualified in the Calibration, you don't start in the
            Acceptance Run.
          </li>
        </ul>
      </div>

      <h2 class="title is-4 mt-6">Timing</h2>

      <div class="content">
        <ul>
          <li>
            Timed from the start at the foot of the escalator to the finish at
            the top.
          </li>
          <li>Same time, same place. The next place stays empty.</li>
        </ul>
      </div>

      <h2 class="title is-4 mt-6">Award ceremony</h2>

      <div class="content">
        <p>
          Awards go to <strong>places 1 to 3 of the Acceptance Run</strong>,
          separately for women and men.
        </p>
        <p>
          No further categories in the first year. Later on, we may split the
          men further, for example by age.
        </p>

        <p class="is-size-5 has-text-weight-bold mt-5">
          If it's too strong, you're too weak. 🦾
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.begriffe {
  list-style: none;
  margin-left: 0;
  border-left: 3px solid var(--akzent);
  padding-left: 1rem;
}
</style>
