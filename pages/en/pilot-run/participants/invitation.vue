<script setup>
// English version of pages/nullserie/teilnehmende/einladung.vue
definePageMeta({ sprachen: { de: "/teilnehmende/einladung", en: "/en/participants/invitation" } });

const titel = "Eskalation Frankfurt · Pilot Run · Invitation";
const text =
  "You can run if you've already started at one of our races. Everyone else signs up for the waiting list.";

useSeoMeta({
  title: "Invitation",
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
</script>

<template>
  <section class="section">
    <div class="container is-max-desktop">
      <PageIntro title="Invitation only">
        <p>You can run if you've already started at one of these races:</p>
      </PageIntro>

      <div class="content">
        <ul class="wettkaempfe">
          <li v-for="w in wettkaempfe" :key="w.name + w.jahr">
            <strong>{{ w.name }} {{ w.jahr }}</strong>
          </li>
        </ul>

        <p>
          <strong>Why you?</strong> Not because you're faster than anyone
          else. Well, maybe you are 😉 But also because you were there when
          something ran for the first time.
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

      <h2 class="title is-4 mt-6">What else you need</h2>

      <div class="content">
        <p>
          <strong>Valid G 26.3 – or no start.</strong> Even without breathing
          air: an escalator coming at you takes you to the limit. That's why at
          Eskalation the G 26.3 always applies to everyone.
        </p>
        <p>
          Not from Germany? Then you need the G 26.3 or your country's
          equivalent – the medical clearance to wear breathing apparatus.
        </p>
        <p>
          Plus your full turnout gear and your own SCBA.
          <NuxtLink
            to="/en/race/conditions#ausruestung"
            class="has-text-weight-bold gold-link"
            >Gear in detail →</NuxtLink
          >
        </p>
      </div>

      <Startgebuehr class="mt-6" />

      <details class="warteliste mt-6">
        <summary class="has-text-weight-bold">
          You weren't at any of them – but you really want in?
        </summary>
        <p class="mt-3">
          Love that! But the Pilot Run stays with those who've already run a
          first edition with us.
        </p>
        <p class="mb-4">
          Sign up anyway: we'll get in touch when Eskalation Essen kicks off –
          and at the latest when the escalator in Frankfurt comes at everyone
          in 2028.
        </p>
        <InterestForm nullserie />
      </details>
    </div>
  </section>
</template>

<style scoped>
.wettkaempfe {
  list-style: none;
  margin-left: 0;
  border-left: 3px solid var(--akzent);
  padding-left: 1rem;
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

</style>
