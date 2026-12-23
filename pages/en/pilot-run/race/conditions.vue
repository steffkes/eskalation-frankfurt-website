<script setup>
// English version of pages/nullserie/wettkampf/bedingungen.vue
definePageMeta({ sprachen: { de: "/wettkampf/bedingungen", en: "/en/race/conditions" } });

const titel = "Eskalation · General conditions";
const text =
  "What applies at every one of our races: gear, G 26.3, disqualification, entry fee and liability.";

useSeoMeta({
  title: "General conditions",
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
      <PageIntro title="General conditions">
        <p>
          This applies, in principle, at every one of our races. What Eskalation
          does differently is under
          <NuxtLink to="/en/race/rules" class="gold-link"
            >Rules & scoring →</NuxtLink
          >
        </p>
      </PageIntro>

      <AllgemeineBedingungen />
    </div>
  </section>
</template>
