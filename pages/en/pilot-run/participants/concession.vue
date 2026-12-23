<script setup>
// English version of pages/nullserie/teilnehmende/sonderfreigabe.vue.
// Personal link, not in the navigation, sitemap or search engines.
// "Concession" is the quality-management term (ISO 9000) for "Sonderfreigabe".

const titel = "Concession for the Pilot Run @ Eskalation Frankfurt";
const text =
  "The Pilot Run is invitation only. For you, we're making an exception: the concession. Stair race against the escalator · Sat, 27 Feb 2027 · MyZeil Frankfurt";

definePageMeta({
  sprachen: { de: "/teilnehmende/sonderfreigabe", en: "/en/participants/concession" },
});

useSeoMeta({
  title: "Concession",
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
      <PageIntro title="Concession">
        <p>
          In manufacturing, a concession is the permission to release a part
          even though it doesn't meet a requirement. That's what you're
          getting.
        </p>
      </PageIntro>

      <FaktenLeiste
        class="mb-4"
        :fakten="[
          { heading: 'Saturday', title: '27 Feb', sub: '2027' },
          { heading: 'Time', title: '10–14', sub: 'planned' },
          { heading: 'Frankfurt', title: 'MyZeil' },
        ]"
      />

      <div class="content">
        <h3>What it's about</h3>
        <p>
          You run up the 47 m escalator at MyZeil, solo, not as a team. First
          in the <strong>Calibration</strong>: the escalator stands still, your
          time sets your start position. Then in the
          <strong>Acceptance Run</strong>: the escalator comes at you.
        </p>
      </div>

      <TaktLeiste class="mb-5" />

      <div class="content">
        <p>
          The Pilot Run is the first edition. In industry, that's the first
          batch off the line before series production starts. It's a real
          race, with real results.
          <NuxtLink to="/en" class="gold-link">More about the Pilot Run →</NuxtLink>
        </p>

        <h3>Why you're in</h3>
        <p>
          Normally, you can only run if you've already started at one of our
          races. Those people know the first time never goes perfectly, and
          they start anyway.
        </p>
        <p>
          You haven't been there yet. But we know you – or someone we trust
          recommended you. That's enough for us.
          <strong>This link is for you.</strong> Please don't pass it on.
        </p>

        <h3>What to expect</h3>
      </div>

      <div class="notification is-warning is-light content">
        <p>
          <strong>There will be bumps.</strong> Procedures, schedule and
          equipment are running under load for the first time. Not everything
          will go smoothly.
        </p>
        <p>
          <strong>Shutdown is at 14:00.</strong> Unlike other races, it doesn't
          end once everyone has run, but at a fixed time. The escalator is only
          ours until then.
          <span class="tag is-warning">provisional</span>
          <NuxtLink to="/en/race/schedule" class="gold-link">Schedule →</NuxtLink>
        </p>
        <p>
          <strong>You don't pick a start time.</strong> Everyone runs the
          Calibration right at the beginning. After that, your time decides
          when it's your turn in the Acceptance Run – plan your day until
          Shutdown.
        </p>
        <p>
          <strong>It may not come at you at all.</strong> If you haven't
          started by Shutdown, you don't run the Acceptance Run. Your
          Calibration sets the order: the faster you are, the safer your start.
          <NuxtLink to="/en/race/rules" class="gold-link">Rules →</NuxtLink>
        </p>
      </div>

      <div class="content">
        <h3>What you need</h3>
        <p>
          <strong>Valid G 26.3 – or no start.</strong> You run without
          breathing air: full turnout gear, your own SCBA on your back, mask
          not on.
          <NuxtLink to="/en/race/conditions#ausruestung" class="gold-link"
            >Gear in detail →</NuxtLink
          >
        </p>
      </div>

      <div class="content">
        <h3>When you sign up</h3>
        <!-- Feld und Auswahl heißen so im (deutschen) Stripe-Formular -->
        <p>
          The sign-up form is in German. Under „Dabei gewesen bei“ (“took part
          in”), select <strong>Sonderfreigabe</strong>.
        </p>
      </div>

      <Startgebuehr titel="What it costs" class="mt-6" />

      <p class="mt-6">
        <NuxtLink to="/en/participants/getting-there" class="gold-link"
          >How to get to MyZeil →</NuxtLink
        >
      </p>
    </div>
  </section>
</template>
