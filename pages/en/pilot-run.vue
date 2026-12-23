<script setup>
definePageMeta({ sprachen: { de: "/", en: "/en" } });
// English version of the Nullserie, nullserie.eskalation-frankfurt.de/en
import { stufen, aktiveStufe } from "~/startgebuehr.js";

const titel = "Eskalation Frankfurt · Pilot Run";
const text =
  "The stair race for firefighters against the escalator – 27 February 2027 at MyZeil, Frankfurt. The first edition: real, but not finished yet. Invitation only.";

useHead({ htmlAttrs: { lang: "en" } });
useSeoMeta({
  title: "Pilot Run",
  description: text,
  ogTitle: titel,
  ogDescription: text,
  twitterTitle: titel,
  twitterDescription: text,
});

const wettkaempfe = [
  { name: "Schanzenlauf Oberstdorf", jahr: "2023" },
  { name: "Schachmatt Ulm", jahr: "2024" },
  { name: "Fire Trail Nesselwang", jahr: "2025" },
  { name: "Schachmatt Ulm", jahr: "2026" },
  { name: "Münsterturmlauf Ulm", jahr: "2026" },
  { name: "Munich Sunrise", jahr: "2026" },
  { name: "Fire Trail Nesselwang", jahr: "2026" },
];

const { tickets, ausgebucht } = useTickets();

const relativ = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
const zuletzt = computed(() => {
  if (!tickets.value?.last) return null;
  let wert = (new Date(tickets.value.last) - Date.now()) / 1000;
  const einheiten = [
    [60, "second"],
    [60, "minute"],
    [24, "hour"],
    [7, "day"],
    [4.35, "week"],
    [12, "month"],
    [Infinity, "year"],
  ];
  for (const [teiler, einheit] of einheiten) {
    if (Math.abs(wert) < teiler) {
      return relativ.format(Math.round(wert), einheit);
    }
    wert /= teiler;
  }
});

// price tiers from startgebuehr.js, names and deadlines in English
const englisch = {
  kaltstart: { label: "Cold Start", text: "sold out" },
  anlauf: { label: "Ramp-up", text: "until 24 Dec" },
  normalbetrieb: { label: "Normal Operation", text: "until 10 Jan" },
  volllast: { label: "Full Load", text: "from 11 Jan" },
};
const aktiv = aktiveStufe();
const aktuell = stufen[aktiv];
const gebuehren = stufen
  .map((s, i) => ({
    ...s,
    ...englisch[s.key],
    status: i < aktiv ? "abgelaufen" : i === aktiv ? "aktiv" : undefined,
  }))
  .reverse();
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
        <p>You can run if you've started at one of these races:</p>

        <ul class="wettkaempfe">
          <li v-for="w in wettkaempfe" :key="w.name + w.jahr">
            <strong>{{ w.name }} {{ w.jahr }}</strong>
          </li>
        </ul>

        <p>
          <strong>Why you?</strong> Not because you're faster than anyone
          else. Because you were there when something ran for the first time.
        </p>
        <p>
          Each of these races was new when you ran it. You know the first time
          never goes perfectly. You started anyway. That's exactly the attitude
          the Pilot Run needs.
        </p>
        <p>
          How fast you need to be, we'll only decide at the Pilot Run. Records
          come once everything is set.
        </p>

        <p>
          Our thank-you to you: if you've raced with us before, you go first.
          <strong
            >Before the escalator comes at everyone else, it comes at
            you.</strong
          >
        </p>
      </div>

      <details class="warteliste mt-5">
        <summary class="has-text-weight-bold">
          You weren't at any of them – but you really want in?
        </summary>
        <p class="mt-3">
          Love that! But the Pilot Run stays with those who've already run a
          first time with us.
        </p>
        <p class="mb-4">
          Sign up anyway: we'll get in touch when Eskalation Essen kicks off –
          and at the latest when the escalator in Frankfurt comes at everyone
          in 2028.
        </p>
        <InterestForm nullserie en />
      </details>

      <h2 class="title is-4 mt-6">G 26.3 – for everyone</h2>

      <div class="content">
        <p>
          You run without breathing air – but the SCBA is still on your back.
          And for everyone:
          <strong>Valid G 26.3 or your country's equivalent – or no start.</strong>
        </p>
        <p>
          G 26.3 is the German medical fitness exam for SCBA wearers. Not from
          Germany? Then bring the equivalent medical certificate from your
          country – the one that clears you to wear breathing apparatus.
        </p>
        <p>
          At other races you only need it when you run on air. Not at
          Eskalation: an escalator coming at you takes you to the limit. So here,
          it always applies to everyone.
        </p>
      </div>

      <h2 class="title is-4 mt-6">The rhythm</h2>

      <div class="content">
        <p>
          The escalator isn't ours alone. We take turns with regular
          operations:
          <strong>15 minutes us, 15 minutes shoppers.</strong>
          In between, the escalator is cleared and switched over.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Two rounds against the escalator</h2>

      <div class="content">
        <p><strong>You run solo, not as a team.</strong></p>
        <h3 class="is-size-5">1. Calibration – the escalator stands still</h3>
        <p>
          Everyone runs. You go up like a normal staircase, against the clock.
          <strong
            >Your time sets your start position in the Acceptance Run.</strong
          >
        </p>
        <p>
          You run on your own, but probably not alone on the escalator. The
          next runner starts
          after a fixed time – or once you pass a marker at half or
          three-quarter height.
          <span class="tag is-warning is-light">to be decided</span>
        </p>

        <h3 class="is-size-5">2. Acceptance Run – the escalator runs down</h3>
        <p>
          Now it's coming at you.
          <strong
            >Your goal: reach the top. Its goal: take you back down.</strong
          >
        </p>
        <p>
          Only one person on the escalator at a time. Women and men each have
          a start list sorted by Calibration time.
          <strong
            >Starts alternate between both lists, fastest first.</strong
          >
          You don't race each other – no knockout, no head-to-head. Everyone
          runs alone against the escalator and the clock. The lists only set
          the order.
        </p>

        <h3 class="is-size-5">Shutdown</h3>
        <p>
          At a fixed time, it's over. Nobody starts the Acceptance Run after
          that. Unlike other races, it doesn't end once everyone has run: the
          escalator is only ours until then.
          <strong
            >There's no guaranteed start – the faster your Calibration, the
            safer your start.</strong
          >
          <span class="tag is-warning is-light">planned: 2 pm</span>
        </p>
      </div>

      <QuoteElement name="Marcus" department="FF Taufkirchen/Vils">
        Ja bist du deppert 🙈
      </QuoteElement>

      <div class="content">
        <p class="mb-2">
          <strong>When the escalator wins</strong>
        </p>
        <ul>
          <li>
            If you haven't reached the halfway point after
            <strong>60 seconds</strong>.
          </li>
          <li>
            If you stop, you get counted out: after
            <strong>five seconds without progress</strong>, your run is over.
          </li>
        </ul>

        <p>
          <strong>The escalator never stops.</strong> If you're out or give up:
          stand still, hold the handrail, ride along. The escalator takes you
          back to the start and clears the way for the next runner.
        </p>
      </div>

      <h2 class="title is-4 mt-6">Scoring</h2>

      <div class="content">
        <p>
          One category: <strong>without breathing air</strong>. That means
          full turnout gear and the SCBA on your back – but no mask on, and so
          no demand valve.
        </p>
        <p>
          Calibration and Acceptance Run are <strong>scored separately</strong>,
          each for women and men. There's no overall ranking.
        </p>
        <p>
          Awards go to <strong>places 1 to 3 of the Acceptance Run</strong>. No
          further age groups in the first year.
        </p>
        <p>
          <NuxtLink to="/wettkampf/regeln" class="has-text-weight-bold regeln-link"
            >All rules, gear and results (German) →</NuxtLink
          >
        </p>
      </div>

      <h2 class="title is-4 mt-6">Entry fee</h2>

      <ul class="gebuehren mb-3">
        <li
          v-for="g in gebuehren"
          :key="g.key"
          class="gebuehr"
          :class="g.status"
        >
          <span class="gebuehr-zeile">
            <span v-if="g.key === 'kaltstart'" class="gebuehr-name">
              <span class="label-zeile">
                <span class="fakt-label">{{ g.label }}</span>
                <span class="fakt-text">{{ g.text }}</span>
              </span>
              <span class="fakt-text">
                The machine was still cold, not even the date was set. Whoever
                got on board back then trusted us blindly. Thank you!
              </span>
            </span>
            <span v-else class="gebuehr-name">
              <span class="fakt-label">{{ g.label }}</span>
              <span class="fakt-text">{{ g.text }}</span>
            </span>
            <span class="fakt-zahl">{{ g.preis }}</span>
          </span>
        </li>
      </ul>

      <p class="is-size-7 has-text-grey">
        The earlier you sign up, the less you pay. Late comers pay extra.
      </p>

      <p v-if="aktuell" class="mt-5 mb-2">
        <AusgebuchtButton v-if="ausgebucht" englisch class="is-medium" />
        <a v-else href="/anmelden" class="button is-medium is-fullwidth cta">
          Sign up now – {{ aktuell.preis }}
        </a>
      </p>

      <p v-if="tickets?.count" class="verkauft has-text-centered is-size-7">
        <strong>{{ tickets.count }}×</strong> booked<template v-if="zuletzt"
          >, last {{ zuletzt }}</template
        >
      </p>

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

        <p class="is-size-5 has-text-weight-bold mt-5">
          Step on. Or the escalator sends you back. 🦾
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fakt-zahl {
  font-size: clamp(1.3rem, 6.5vw, 2rem);
  white-space: nowrap;
  font-weight: 800;
  line-height: 1.1;
  color: #8c6a22;
}

.fakt-text {
  font-size: 0.8rem;
  color: var(--bulma-text-weak);
}

.gebuehren {
  border-top: 3px solid #dab15e;
  border-bottom: 3px solid #dab15e;
}

.gebuehr-zeile {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.75rem;
}

.label-zeile {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
}

.gebuehr + .gebuehr {
  border-top: 1px solid var(--bulma-border-weak);
}

.gebuehr-name {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.15rem;
}

.gebuehr .fakt-label {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.1em 0.5em;
  border-radius: 3px;
  background: var(--bulma-scheme-main-ter);
  color: var(--bulma-text-strong);
}

.gebuehr .fakt-zahl {
  text-align: right;
  font-size: clamp(1.3rem, 6vw, 1.75rem);
}

.verkauft {
  color: var(--bulma-text);
}

.verkauft strong {
  color: #8c6a22;
}

.gebuehr.abgelaufen .gebuehr-name,
.gebuehr.abgelaufen .fakt-zahl {
  opacity: 0.4;
}

.gebuehr.aktiv .fakt-label {
  background: #dab15e;
  color: #09090b;
}

.gebuehr.aktiv {
  background: rgba(218, 177, 94, 0.12);
}

.gebuehr.aktiv .fakt-text {
  color: var(--bulma-text-strong);
  font-weight: 600;
}

.cta {
  background: #dab15e;
  border-color: #dab15e;
  color: #09090b;
  font-weight: 700;
}

.cta:hover {
  background: #c99c3f;
  color: #09090b;
}

.regeln-link {
  color: #8c6a22;
}

.warteliste {
  background: var(--bulma-scheme-main-bis);
  border-radius: 6px;
  padding: 1rem 1.25rem;
}

.warteliste summary {
  cursor: pointer;
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}

.warteliste summary::-webkit-details-marker {
  display: none;
}

.warteliste summary::after {
  content: "+";
}

.warteliste[open] summary::after {
  content: "–";
}

/* Instagram braucht 326 px; mobil steht der Beitrag unter dem Text, dort nicht erzwingen */
@media screen and (min-width: 1024px) {
  .intro-reel .is-narrow {
    min-width: 326px;
  }
}

.wettkaempfe {
  list-style: none;
  margin-left: 0;
  border-left: 3px solid #dab15e;
  padding-left: 1rem;
}

/* dunkles Gold ist auf dunklem Grund zu schwach */
@media (prefers-color-scheme: dark) {
  .fakt-zahl,
  .verkauft strong,
  .regeln-link {
    color: #dab15e;
  }
}
</style>
